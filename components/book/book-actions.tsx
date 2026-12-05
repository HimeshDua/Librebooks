'use client';

import Link from 'next/link';
import {BookOpen, Download} from '@hugeicons/core-free-icons';
import {HugeiconsIcon} from '@hugeicons/react';
import {cn} from '@/lib/utils';
import type {Book} from '@/types/book';
import AuthDialog from '../auth/auth-dialog';
import ToggleFavoriteBook from '../favoritism/toggle-favorite-book';
import {buttonVariants} from '../ui/button';

type Props = {
  userId: string | null;
  book: Pick<Book, 'id' | 'title' | 'epub_url' | 'gutenberg_id'>;
};

export function UserBookActions({userId, book}: Props) {
  const downloadClass = 'size-11 shrink-0 gap-2 px-0 @min-[25rem]:w-auto @min-[25rem]:px-5';
  const downloadLabel = (
    <>
      <HugeiconsIcon icon={Download} className="size-5" aria-hidden="true" />
      <span className="sr-only @min-[25rem]:not-sr-only">Download EPUB</span>
    </>
  );

  return (
    <div role="group" aria-label="Book actions" className="@container mt-4 flex w-full items-center gap-2.5">
      {book.epub_url && book.gutenberg_id != null && (
        <Link
          href={`/read/${book.gutenberg_id}`}
          prefetch={false}
          className={cn(buttonVariants(), 'h-11 max-w-60 flex-1 gap-2 font-semibold')}
        >
          <HugeiconsIcon icon={BookOpen} className="size-5" aria-hidden="true" />
          Read Online
        </Link>
      )}
      {book.epub_url && (userId ? (
        <a
          href={book.epub_url}
          target="_blank"
          rel="noopener noreferrer"
          title="Download EPUB"
          className={cn(buttonVariants({variant: 'outline'}), downloadClass)}
        >
          {downloadLabel}
        </a>
      ) : (
        <AuthDialog
          description="download books"
          dialogTrigger={downloadLabel}
          triggerClassName={downloadClass}
        />
      ))}
      <ToggleFavoriteBook
        userId={userId}
        bookId={book.id}
        bookTitle={book.title}
        variant="outline"
        className="size-11 hover:text-primary aria-pressed:border-primary/30 aria-pressed:bg-primary/10 aria-pressed:text-primary [&_svg]:size-5"
      />
    </div>
  );
}
