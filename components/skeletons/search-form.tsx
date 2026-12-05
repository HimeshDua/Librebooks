import {Skeleton} from '../ui/skeleton';

export function SearchFormSkeleton() {
  return (
    <div aria-hidden="true" className="mx-auto flex w-full max-w-2xl items-center gap-2">
      <Skeleton className="h-8 flex-1 rounded-full" />
      <Skeleton className="h-8 w-24 rounded-full" />
    </div>
  );
}
