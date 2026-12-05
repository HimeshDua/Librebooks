import {Suspense} from 'react';
import Link from 'next/link';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '../ui/breadcrumb';
import BackButton from '../back-button';
import {StructuredData} from './metadata';
import type {Book} from '@/types/book';
import {UserBookActions} from './book-actions';
import {notFound} from 'next/navigation';
import {BookCover} from './book-cover';
import {UserBookActionsSkeleton} from '../skeletons/book-actions';

type DetailedBookSectionProps = {
  userId: string | null;
  book: Book;
};

export default async function DetailedBookSection({userId, book}: DetailedBookSectionProps) {
  if (!book) return notFound();
  return (
    <article aria-labelledby="book-title">
      <StructuredData book={book} />

      <div className="max-w-6xl mx-auto px-4 sm:px-0 py-10 pt-4">
        <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <BackButton className="cursor-pointer text-muted-foreground transition-colors hover:text-foreground" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href="/">Home</Link>} />
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href="/library">Library</Link>} />
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <span aria-current="page" className="text-foreground">{book.title}</span>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 flex flex-col items-center">
            <div className="relative w-full aspect-3/4 rounded-2xl overflow-hidden shadow-xl bg-muted">
              <BookCover
                src={book.cover_url}
                alt={`Cover of ${book.title}`}
                fill
                sizes="(min-width: 1280px) 424px, (min-width: 1024px) 373px, (min-width: 768px) 348px, (min-width: 640px) 576px, calc(100vw - 96px)"
                preload
                className="object-cover"
              />
            </div>
          </div>

          <div className="sm:col-span-1 md:col-span-1 lg:col-span-3 flex flex-col gap-y-2 justify-center">
            <h1 id="book-title" className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
              {book.title}
            </h1>

            <div className="flex flex-col gap-y-0 text-muted-foreground text-md mb-4">
              <p>
                by <span className="font-medium text-foreground">{book.author}</span>
              </p>
              {book.languages?.length > 0 && (
                <p>
                  Language:{' '}
                  <span className="font-medium text-foreground">[{book.languages.join(', ')}]</span>
                </p>
              )}
            </div>

            {book.summaries && (
              <section className="max-w-3xl">
                <h2 className="text-xl font-semibold mb-2">About this book</h2>
                <p className="text-base leading-relaxed tracking-normal text-muted-foreground">
                  {book.summaries?.join('\n\n')}
                </p>
              </section>
            )}

            <div className="mt-4 flex flex-col sm:flex-row flex-wrap items-center gap-3">
              <Suspense fallback={<UserBookActionsSkeleton />}>
                <UserBookActions
                  userId={userId}
                  book={{id: book.id, title: book.title, epub_url: book.epub_url, gutenberg_id: book.gutenberg_id}}
                />
              </Suspense>
            </div>

            <section className="mt-14 border-y border-border py-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
                <Meta label="Downloads" value={book.download_count?.toLocaleString()} />
                <Meta label="Language" value={book.languages?.join(', ')} />
                <Meta label="Source" value={book.source ?? undefined} />
                <Meta label="Copyright" value={book.copyright == null ? undefined : book.copyright ? 'Yes' : 'No'} />
              </div>
            </section>
          </div>
        </section>
      </div>
    </article>
  );
}

function Meta({label, value}: {label: string; value?: string}) {
  return (
    <div>
      <div className="text-muted-foreground">{label}</div>
      <div className="font-semibold text-foreground">{value || '—'}</div>
    </div>
  );
}
