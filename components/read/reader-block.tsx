'use client';

import {BookLoading, Pip} from '@/components/pip';
import {BrandLogo} from '@/components/brand-logo';
import {StatusLink, StatusPage} from '@/components/status-page';
import {useEffect, useState, useRef} from 'react';
import {createPortal} from 'react-dom';
import {ThemeToggleButton} from '../essentials/toggle-theme-button';
import {useIsMobile} from '@/hooks/useIsMobile';
import {useReaderHighlights} from './use-reader-highlights';
import {enableReaderTouch} from './reader-touch';
import {toast} from 'sonner';
import {getReadingLocation, saveReadingLocation} from '@/lib/reader/progress';
import {downloadEpub, loadEpub} from '@/lib/reader/reader-data';
import {useQuery, useQueryClient} from '@tanstack/react-query';
import {useRouter} from 'next/navigation';
import {ReactReader, type IEpubViewProps} from 'react-reader';
import {useTheme} from 'next-themes';
import {Button} from '../ui/button';
import {cn} from '@/lib/utils';
import {
  ArrowRight,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Copy,
  Maximize2,
  Menu,
  Minimize2,
  MousePointer,
  Reload,
  Trash,
  Type,
} from '@hugeicons/core-free-icons';
import {HugeiconsIcon} from '@hugeicons/react';
import ReaderSkeleton from '../skeletons/reader';
import {Popover, PopoverContent, PopoverTrigger} from '../ui/popover';

type Rendition = Parameters<NonNullable<IEpubViewProps['getRendition']>>[0];

type TocItem = {
  label: string;
  href: string;
};

export default function ReaderComponent({id}: {id: string}) {
  const queryClient = useQueryClient();
  const [readerShell, setReaderShell] = useState<HTMLDivElement | null>(null);
  const bookKey = ['reader', 'epub', id] as const;
  const book = useQuery({
    queryKey: bookKey,
    queryFn: ({signal}) => loadEpub(id, signal),
    networkMode: 'always',
    staleTime: Infinity,
    retry: false,
  });
  const [location, setLocation] = useState(() => getReadingLocation(id));

  const [rendition, setRendition] = useState<Rendition>();
  const [highlightsOpen, setHighlightsOpen] = useState(false);

  const [renderKey, setRenderKey] = useState<number>(0);
  const [fontSize, setFontSize] = useState<number>(100);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [showToc, setShowToc] = useState(false);
  const [toc, setToc] = useState<TocItem[]>([]);
  const {resolvedTheme} = useTheme();
  const isMobile = useIsMobile();
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const router = useRouter();
  const readerTheme = resolvedTheme === 'dark' ? 'readhanded-dark' : 'readhanded-light';
  const {highlights: selections, savedLocally, remove} = useReaderHighlights(id, rendition, Boolean(isMobile));

  const retryDownload = () => {
    void queryClient.fetchQuery({
      queryKey: bookKey,
      queryFn: ({signal}) => downloadEpub(id, signal, 'reload'),
      staleTime: 0,
      networkMode: 'always',
      retry: false,
    }).then(() => setRenderKey(key => key + 1)).catch(() => {
      // The query exposes the error to the reader.
    });
  };

  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  useEffect(() => {
    const handleMouseMove = () => {
      setShowControls(true);

      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }

      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 3000);
    };

    handleMouseMove();

    document.addEventListener('mousemove', handleMouseMove);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    rendition?.themes.select(readerTheme);
  }, [rendition, readerTheme]);

  const goToHighlight = async (cfi: string) => {
    if (!rendition) return;
    try {
      const range = await rendition.book.getRange(cfi);
      if (!range || range.collapsed) throw new Error('Passage unavailable');
      setHighlightsOpen(false);
      const onError = () => toast.error('Couldn’t open this passage');
      rendition.on('displayError', onError);
      // EPUB.js emits displayError without settling the display promise.
      const timeout = setTimeout(() => rendition.off('displayError', onError), 10000);
      void rendition.display(cfi).catch(onError).finally(() => {
        clearTimeout(timeout);
        rendition.off('displayError', onError);
      });
    } catch {
      toast.error('Couldn’t open this passage');
    }
  };

  const adjustFontSize = (delta: number) => {
    const newSize = Math.min(160, Math.max(80, fontSize + delta));
    setFontSize(newSize);
    rendition?.themes.fontSize(`${newSize}%`);
  };

  const resetFontSize = () => {
    setFontSize(100);
    rendition?.themes.fontSize('100%');
  };

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(console.error);
    } else {
      document.exitFullscreen().catch(console.error);
    }
  };

  const handlePrev = () => {
    void rendition?.prev();
  };

  const handleNext = () => {
    void rendition?.next();
  };

  const handleBack = () => {
    router.back();
  };

  const toggleToc = () => {
    setShowToc(!showToc);
  };

  const handleTocClick = (href: string) => {
    void rendition?.display(href);
    setShowToc(false);
    setLocation(href);
  };


  if (!book.data && (book.isFetching || book.isPending)) {
    return <ReaderSkeleton />;
  }

  if (!book.data) {
    return (
      <main>
        <StatusPage
          label="Reader"
          title="Couldn’t load this book"
          description="Check your connection, then try downloading the book again."
          fullScreen
        >
          <Button onClick={retryDownload} className="h-11 px-5">Try again</Button>
          <StatusLink href="/library" secondary>Browse the library</StatusLink>
        </StatusPage>
      </main>
    );
  }

  return (
    <div ref={setReaderShell} className="reader-shell relative flex flex-col h-screen pb-8 bg-background text-foreground transition-all overflow-hidden">
      <div className="fixed bottom-20 right-4 z-50">
        <Popover open={highlightsOpen} onOpenChange={setHighlightsOpen}>
          <PopoverTrigger
            render={
              <Button
                size="icon"
                className="h-12 w-12 rounded-full shadow-lg relative hover:scale-105 transition-transform duration-200"
                aria-label="Highlights"
                title={
                  selections.length > 0
                    ? `View ${selections.length} highlight${selections.length !== 1 ? 's' : ''}`
                    : 'No highlights yet'
                }
              >
                <HugeiconsIcon icon={Bookmark} className="size-5" />
                {selections.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full h-6 w-6 flex items-center justify-center">
                    {selections.length}
                  </span>
                )}
              </Button>
            }
          />
          <PopoverContent className="w-80 max-w-[calc(100vw-2rem)]" align="end" side="top" aria-label="Highlights">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-medium leading-none">Highlights</h4>
                {selections.length > 0 && (
                  <span className="text-xs text-muted-foreground">
                    {selections.length} item{selections.length !== 1 ? 's' : ''}
                  </span>
                )}
              </div>
              <div className="max-h-80 overflow-y-auto">
                {selections.length > 0 ? (
                  <ul className="space-y-4">
                    {selections.map(({text, cfiRange, sectionIndex, offset}, i) => (
                      <li
                        key={cfiRange}
                        className="p-3 bg-muted/50 rounded-lg group hover:bg-muted/70 transition-colors"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-xs text-muted-foreground">Highlight {i + 1}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => void goToHighlight(cfiRange)}
                            className="h-6 px-2 text-xs [@media(hover:hover)]:opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
                          >
                            <HugeiconsIcon icon={ArrowRight} className="size-3 mr-1" />
                            Go to
                          </Button>
                        </div>
                        <p className="text-sm line-clamp-3 italic mb-3">{text}</p>
                        <div className="flex gap-2 mt-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={async () => {
                              try {
                                await navigator.clipboard.writeText(text);
                                toast.success('Highlight copied');
                              } catch {
                                toast.error('Couldn’t copy highlight');
                              }
                            }}
                            className="h-6 px-2 text-xs flex-1"
                          >
                            <HugeiconsIcon icon={Copy} className="size-3 mr-1" />
                            Copy
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => remove([{text, cfiRange, sectionIndex, offset}])}
                            className="h-6 px-2 text-xs flex-1"
                          >
                            <HugeiconsIcon icon={Trash} className="size-3 mr-1" />
                            Remove
                          </Button>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="py-8 text-center space-y-4">
                    <Pip size={84} />
                    <div>
                      <h5 className="font-medium mb-1">No highlights yet</h5>
                      <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                        Select any text while reading to save it here for later reference
                      </p>
                    </div>
                    <div className="pt-2">
                      <div className="inline-flex items-center gap-2 text-xs text-muted-foreground bg-muted/30 px-3 py-1.5 rounded-full">
                        <HugeiconsIcon icon={MousePointer} className="size-3" />
                        <span>{isMobile ? 'Touch and hold to select text' : 'Click & drag to select text'}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {selections.length > 0 && (
                <div className="pt-2 border-t">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{savedLocally ? 'Highlights are saved locally' : 'Local storage unavailable'}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        const confirm = window.confirm(
                          `Are you sure you want to remove all ${selections.length} highlight${selections.length !== 1 ? 's' : ''}?`
                        );
                        if (confirm) {
                          remove(selections);
                        }
                      }}
                      className="h-6 px-2 text-xs text-destructive hover:text-destructive"
                      disabled={selections.length === 0}
                    >
                      Clear all
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </PopoverContent>
        </Popover>
      </div>
      {/* Top Controls */}

      <header
        className={cn(
          'flex items-center justify-between border-b border-border/50 bg-background/95 px-4 py-3 backdrop-blur-lg',
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          showControls ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0',
          isMobile && 'translate-y-0 opacity-100'
        )}
      >
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            onClick={handleBack}
            className="flex items-center gap-2 hover:bg-primary/10"
          >
            <HugeiconsIcon icon={ChevronLeft} className="size-4" />
            <span className="hidden sm:inline">Library</span>
          </Button>

          <Button
            variant="ghost"
            onClick={toggleToc}
            className="flex items-center gap-2 hover:bg-primary/10"
            title="Table of Contents"
          >
            <HugeiconsIcon icon={Menu} className="size-4" />

            <span className="hidden sm:inline">Chapters</span>
          </Button>
        </div>

        <div className="flex items-center gap-1">
          <div className="text-sm font-medium hidden sm:flex items-center gap-2"><BrandLogo /> Readhanded Reader</div>
        </div>

        <div className="flex items-center gap-1">
          <div className="flex items-center gap-1 mr-2 border-r border-border/50 pr-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setRenderKey(prev => prev + 1)}
              title="Reload Page"
              className="h-9 w-9"
            >
              <HugeiconsIcon icon={Reload} className="size-4" />
              <span className="sr-only">Reload the page</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => adjustFontSize(-10)}
              title="Decrease font size"
              className="h-9 w-9"
            >
              <HugeiconsIcon icon={Type} className="size-4" />
              <span className="sr-only">Decrease font size</span>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={resetFontSize}
              title="Reset font size"
              className="h-9 px-2 text-xs font-normal "
            >
              {fontSize}%
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => adjustFontSize(10)}
              title="Increase font size"
              className="h-9 w-9"
            >
              <HugeiconsIcon icon={Type} className="size-4" />
              <span className="sr-only">Increase font size</span>
            </Button>
          </div>

          <ThemeToggleButton />

          {/* Fullscreen Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleFullScreen}
            title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            className="h-9 w-9"
          >
            {isFullscreen ? (
              <HugeiconsIcon icon={Minimize2} className="size-4" />
            ) : (
              <HugeiconsIcon icon={Maximize2} className="size-4" />
            )}
            <span className="sr-only">Toggle fullscreen</span>
          </Button>
        </div>
      </header>

      <div
        className={`
        fixed left-0 top-0 bottom-0 z-50 w-80 bg-background/95 backdrop-blur-lg border-r border-border/50
        transform transition-transform duration-300 ease-in-out
        ${showToc ? 'translate-x-0' : '-translate-x-full'}
      `}
      >
        <div className="p-4 border-b border-border/50">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Table of Contents</h2>
            <Button variant="ghost" size="sm" onClick={toggleToc}>
              <HugeiconsIcon icon={ChevronLeft} className="size-4" />
            </Button>
          </div>
        </div>
        <div className="h-full overflow-y-auto p-4 pb-36 sm:pb-4">
          {toc.length > 0 ? (
            <ul className="space-y-2">
              {toc.map((item, index) => (
                <li key={index}>
                  <Button
                    variant="ghost"
                    className="w-full justify-start font-normal"
                    onClick={() => handleTocClick(item.href)}
                  >
                    {item.label}
                  </Button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-center text-muted-foreground py-8">
              <p>No chapters available</p>
            </div>
          )}
        </div>
      </div>

      {showToc && (
        <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" onClick={toggleToc} />
      )}

      <div
        id="reader-container"
        className="relative flex-1 overflow-hidden bg-[#FFFACC] dark:bg-[#1B1D1E] transition-colors duration-300"
      >
        {/* Navigation Buttons */}
        {!isMobile && (
          <div
            className={cn(
              'absolute inset-0 z-40 pointer-events-none',
              showControls ? 'opacity-100' : 'opacity-40 md:opacity-0',
              'transition-opacity duration-300'
            )}
          >
            <Button
              onClick={handlePrev}
              className={cn(
                `absolute left-2 top-1/2 -translate-y-1/2 pointer-events-auto
               h-12 w-12 rounded-full bg-primary/80 hover:bg-primary
               backdrop-blur-sm transition-all duration-200
               sm:left-4 sm:h-14 sm:w-14`,
                isMobile && 'opacity-70'
              )}
              size="icon"
            >
              <HugeiconsIcon icon={ChevronLeft} className="size-6 sm:size-7" />
              <span className="sr-only">Previous page</span>
            </Button>

            <Button
              onClick={handleNext}
              className={cn(
                `absolute right-2 top-1/2 -translate-y-1/2 pointer-events-auto
               h-12 w-12 rounded-full bg-primary/80 hover:bg-primary
               backdrop-blur-sm transition-all duration-200
               sm:right-4 sm:h-14 sm:w-14`,
                isMobile && 'opacity-70'
              )}
              size="icon"
            >
              <HugeiconsIcon icon={ChevronRight} className="size-6 sm:7" />
              <span className="sr-only">Next page</span>
            </Button>
          </div>
        )}

        {/* React Reader */}
        <ReactReader
          swipeable={false}
          url={book.data}
          key={renderKey}
          location={location}
          locationChanged={setLocation}
          loadingView={
            <div className="absolute inset-0 grid place-items-center">
              <BookLoading>Opening your book…</BookLoading>
            </div>
          }
          errorView={readerShell && createPortal(
            // Keep recovery actions outside React Reader's swipe overlay and touch handlers.
            <main
              className="reader-failure absolute inset-0 overflow-y-auto bg-background"
              onMouseDown={event => event.stopPropagation()}
            >
              <StatusPage
                label="Reader"
                title={book.isError ? 'Couldn’t download this book' : 'Couldn’t open this book'}
                description="Download a fresh copy and try again."
                fullScreen
              >
                <Button
                  disabled={book.isFetching}
                  onClick={retryDownload}
                  className="h-11 px-5"
                >
                  {book.isFetching ? 'Downloading…' : 'Download again'}
                </Button>
                <StatusLink href="/library" secondary>Browse the library</StatusLink>
              </StatusPage>
            </main>,
            readerShell
          )}
          epubOptions={{
            allowPopups: true,
          }}
          getRendition={renditionProp => {
            setRendition(renditionProp);
            // React Reader skips its callback when reopening at the same saved position.
            renditionProp.on('locationChanged', ({start}: {start: string}) => {
              saveReadingLocation(id, start);
            });

            renditionProp.hooks.content.register((contents: ReturnType<Rendition['getContents']>) => {
              enableReaderTouch(contents.document, direction => {
                void (direction === 'left' ? renditionProp.next() : renditionProp.prev());
              });
            });

            renditionProp.book.loaded.navigation.then(tocData => {
              if (tocData?.toc) {
                const tocItems: TocItem[] = tocData.toc.map(item => ({
                  label: item.label,
                  href: item.href,
                }));
                setToc(tocItems);
              }
            });

            renditionProp.themes.default({
              body: {
                height: '100%',
                lineHeight: '1.8',
                margin: '0',
                padding: '2.5rem',
                fontFamily: "'Georgia', 'Iowan Old Style', 'serif'",
                textRendering: 'optimizeLegibility',
              },
              'p, div, span': {
                lineHeight: 'inherit',
                color: 'inherit',
              },
              'a:hover, p:hover': {
                color: 'inherit',
                textDecoration: 'none',
              },
            });

            renditionProp.themes.register('readhanded-light', {
              'body.readhanded-light': {
                background: '#fffacc !important',
                color: '#1b1b1b !important',
              },
            });
            renditionProp.themes.register('readhanded-dark', {
              'body.readhanded-dark': {
                background: '#1b1d1e !important',
                color: '#d8d3c3 !important',
              },
            });

            renditionProp.themes.select(readerTheme);
            renditionProp.themes.fontSize(`${fontSize}%`);

            const reactReaderContainer = document.querySelector<HTMLElement>(
              '#reader-container > div'
            );
            if (reactReaderContainer) {
              reactReaderContainer.style.height = '100%';
              reactReaderContainer.style.display = 'flex';
              reactReaderContainer.style.flexDirection = 'column';
            }
          }}
        />
      </div>

      {/* Mobile Bottom Controls */}
      {isMobile && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg border-t border-border/50 p-3">
          <div className="flex justify-between items-center">
            <Button variant="ghost" size="sm" onClick={handlePrev} className="flex-1 py-3">
              <HugeiconsIcon icon={ChevronLeft} className="size-4 mr-2" />
              Prev
            </Button>

            <Button variant="ghost" size="sm" onClick={toggleToc} className="flex-1 py-3">
              <HugeiconsIcon icon={Menu} className="size-4 mr-2" />
              Chapters
            </Button>

            <Button variant="ghost" size="sm" onClick={handleNext} className="flex-1 py-3">
              Next
              <HugeiconsIcon icon={ChevronRight} className="size-4 ml-2" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
