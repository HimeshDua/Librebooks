'use client';

import Link from 'next/link';
import {BookCover} from '@/components/book/book-cover';
import {HoverCard, HoverCardContent, HoverCardTrigger} from '@/components/ui/hover-card';
import {Button} from '@/components/ui/button';
import {LocalBook} from '@/types';
import {useViewMode} from '@/store';
import {cn} from '@/lib/utils';
import {Search} from '@hugeicons/core-free-icons';
import {HugeiconsIcon} from '@hugeicons/react';

interface BookDisplayProps {
  books: LocalBook[];
  query: string;
}

const layoutClasses = {
  COMPACT: 'space-y-2 w-full',
  GRID: 'grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 sm:gap-6',
};
const gridCoverSizes = '(min-width: 1280px) 194px, (min-width: 768px) 230px, (min-width: 640px) 276px, calc(50vw - 40px)';

export function BookDisplay({books, query}: BookDisplayProps) {
  const mode = useViewMode(m => m.mode);
  const isCompact = mode === 'COMPACT';

  if (!books || books.length === 0) {
    return (
      <div className="py-20 text-center">
        <div className="max-w-md mx-auto">
          <HugeiconsIcon
            icon={Search}
            className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4"
            aria-hidden="true"
          />
          <h3 className="text-lg font-semibold mb-2">No books found</h3>
          <p className="text-sm text-muted-foreground">
            {query
              ? `No results for "${query}". Try different keywords or browse all books.`
              : 'No books available at the moment. Please check back later.'}
          </p>
          {query && (
            <Button
              nativeButton={false}
              render={
                <Link prefetch href="/library">
                  Browse All Books
                </Link>
              }
              variant="outline"
              className="mt-4"
            />
          )}
        </div>
      </div>
    );
  }

  return (
    <ul role="list" className={cn('transition-all duration-200', layoutClasses[mode])}>
      {books.map((book, index) => (
        <li key={book.slug} className="min-w-0">
          <HoverCard>
            <HoverCardTrigger
              render={
                <Link
                  href={`/book/${book.slug}`}
                  className={cn(
                    'group/card relative flex w-full rounded-lg duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                    isCompact
                      ? 'items-center gap-4 border border-transparent px-2 py-1 hover:border-border hover:bg-muted/50'
                      : 'flex-col'
                  )}
                >
                  <div
                    className={cn(
                      'relative bg-muted overflow-hidden shrink-0 shadow-sm border border-border/50 rounded-lg',
                      isCompact ? 'w-12 h-16 rounded-md' : 'w-full aspect-3/4'
                    )}
                  >
                    <BookCover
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
                  <div className={cn('flex flex-col min-w-0', isCompact ? 'flex-1' : 'p-3')}>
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
