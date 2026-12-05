import Link from 'next/link';
import {cn} from '@/lib/utils';
import {ALL_CATEGORIES, libraryHref} from '@/lib/library/catalog/params';

type PaginationControlsProps = {
  category: string;
  query: string;
  page: number;
  totalPages: number;
};

export function PaginationControls({category, query, page, totalPages}: PaginationControlsProps) {
  if (totalPages <= 1) return null;

  const makeUrl = (newPage: number) =>
    libraryHref({page: newPage, q: query, category: category || ALL_CATEGORIES});
  const previous = page > 1 ? makeUrl(page - 1) : null;
  const next = page < totalPages ? makeUrl(page + 1) : null;
  const controlClassName = cn(
    'inline-flex h-9 items-center rounded-full border border-border bg-background px-3 text-sm font-medium',
    'hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
    'disabled:opacity-50 disabled:hover:bg-background'
  );

  return (
    <nav
      aria-label="Book results pages"
      className="flex w-full flex-wrap items-center justify-center gap-2 md:gap-3"
    >
      {previous ? (
        <Link href={previous} prefetch rel="prev" className={controlClassName}>
          Previous
        </Link>
      ) : (
        <button type="button" disabled className={controlClassName}>Previous</button>
      )}

      <p className="rounded-full bg-muted px-3 py-2 text-center text-sm font-semibold">
        Page {page} of {totalPages}
      </p>

      {next ? (
        <Link href={next} prefetch rel="next" className={controlClassName}>
          Next
        </Link>
      ) : (
        <button type="button" disabled className={controlClassName}>Next</button>
      )}
    </nav>
  );
}
