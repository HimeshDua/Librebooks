import {LibHeader} from '../library/header';
import {Separator} from '../ui/separator';
import {Skeleton} from '../ui/skeleton';
import {BookDisplaySkeleton} from './book-display';
import {SearchFormSkeleton} from './search-form';

export function LibrarySkeleton() {
  return (
    <div className="min-h-screen w-full py-6 sm:py-4 px-4 mx-auto">
      <p role="status" className="sr-only">Loading books…</p>
      <div className="max-w-7xl mx-auto p-0">
        <LibHeader />

        <div className="mb-8" aria-hidden="true">
          <SearchFormSkeleton />
        </div>

        <div
          aria-hidden="true"
          className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <Skeleton className="h-7 w-40" />
          <div className="flex items-center gap-3">
            <Skeleton className="h-8 flex-1 sm:w-70" />
            <Skeleton className="h-10 w-18 sm:order-first" />
          </div>
        </div>

        <Separator className="my-5" />

        <BookDisplaySkeleton />
      </div>
    </div>
  );
}

export default LibrarySkeleton;
