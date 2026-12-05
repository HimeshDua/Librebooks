'use client';

import Link from 'next/link';
import {useState} from 'react';
import {BookCover} from '@/components/book/book-cover';
import {HoverCard, HoverCardContent, HoverCardTrigger} from '@/components/ui/hover-card';
import {StatusLink, StatusPage} from '@/components/status-page';
import {LocalBook} from '@/types';
import {useViewMode} from '@/store';
import {cn} from '@/lib/utils';
import {layoutClasses} from './book-layout';
import styles from './book-display.module.css';

interface BookDisplayProps {
  books: LocalBook[];
  query: string;
}

const gridCoverSizes = '(min-width: 1280px) 194px, (min-width: 768px) 230px, (min-width: 640px) 276px, calc(50vw - 40px)';

function observeCovers(list: HTMLUListElement | null) {
  if (!list || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(entries => {
    let order = 0;
    for (const entry of entries) {
      if (entry.intersectionRatio < 0.12) continue;
      const card = entry.target as HTMLElement;
      card.style.setProperty('--delay', Math.min(order++, 5) * 65 + 'ms');
      card.dataset.visible = 'true';
      observer.unobserve(card);
    }
  }, {threshold: 0.12});

  list.dataset.observing = 'true';
  for (const card of list.children) observer.observe(card);
  return () => {
    observer.disconnect();
    delete list.dataset.observing;
  };
}

export function BookDisplay({books, query}: BookDisplayProps) {
  // Only the first result set gets an entrance. Layout switches have their own transition.
  const [initialBooks] = useState(books);
  const mode = useViewMode(m => m.mode);
  const isCompact = mode === 'COMPACT';
  const initial = books === initialBooks;

  if (!books || books.length === 0) {
    return (
      <StatusPage
        compact
        label="Library"
        title="No matching books"
        description={query
          ? 'Try a shorter title, an author’s last name, or a different category.'
          : 'Try a different category or browse the full library.'}
      >
        <StatusLink href="/library">Browse all books</StatusLink>
      </StatusPage>
    );
  }

  return (
    <ul
      id="library-books"
      ref={initial ? observeCovers : undefined}
      role="list"
      className={cn(layoutClasses[mode], initial && styles.books, isCompact && styles.compact)}
    >
      {books.map((book, index) => (
        <li key={book.slug} className="min-w-0">
          <HoverCard>
            <HoverCardTrigger
              render={
                <Link
                  href={`/book/${book.slug}`}
                  className={cn(
                    'group/card relative flex w-full rounded-lg transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                    isCompact
                      ? 'items-center gap-4 border border-transparent px-2 py-1 hover:border-border hover:bg-muted/50'
                      : 'flex-col'
                  )}
                >
                  <div
                    className={cn(
                      styles.cover,
                      'relative bg-muted overflow-hidden shrink-0 shadow-sm border border-border/50 rounded-lg',
                      isCompact ? 'w-12 h-16 rounded-md' : 'w-full aspect-3/4'
                    )}
                  >
                    <BookCover
                      blurPlaceholder={false}
                      onLoad={event => { event.currentTarget.dataset.ready = 'true'; }}
                      loading={index < 6 ? 'eager' : 'lazy'}
                      src={book.cover_url}
                      fill
                      sizes={isCompact ? '48px' : gridCoverSizes}
                      className={cn(
                        'object-cover',
                        !isCompact && 'motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover/card:scale-[1.01] motion-safe:md:group-hover/card:scale-[1.02]'
                      )}
                    />
                  </div>
                  <div className={cn(styles.caption, 'flex flex-col min-w-0', isCompact ? 'flex-1' : 'p-3')}>
                    <h3
                      className={cn(
                        'font-semibold leading-snug',
                        isCompact ? 'text-sm truncate' : 'text-sm line-clamp-2'
                      )}
                    >
                      {book.title}
                    </h3>

                    <p className="mt-1 text-xs text-muted-foreground truncate">
                      {book.author || 'Unknown'}
                    </p>

                    {isCompact && book.download_count != null && (
                      <span className="mt-1 text-xs text-muted-foreground">
                        {book.download_count.toLocaleString()} downloads
                      </span>
                    )}
                  </div>
                </Link>
              }
            />

            <HoverCardContent
              className="hidden md:block w-72 p-4 bg-background/90 backdrop-blur-xl rounded-xl shadow-lg border border-border/50"
              side="top"
              align="center"
              sideOffset={14}
            >
              <div className="flex gap-3">
                <div className="relative w-20 h-28 shrink-0 rounded-md overflow-hidden bg-muted">
                  <BookCover
                    src={book.cover_url}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-col justify-between min-w-0">
                  <div>
                    <p className="text-sm font-semibold leading-tight line-clamp-2">{book.title}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {book.author || 'Unknown'}
                    </p>
                  </div>

                  {book.download_count != null && (
                    <p className="text-xs text-muted-foreground">
                      {book.download_count.toLocaleString()} downloads
                    </p>
                  )}
                </div>
              </div>
            </HoverCardContent>
          </HoverCard>
        </li>
      ))}
    </ul>
  );
}
