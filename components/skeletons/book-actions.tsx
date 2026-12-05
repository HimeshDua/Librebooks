export function UserBookActionsSkeleton() {
  return (
    <div aria-hidden="true" className="@container mt-4 flex w-full gap-2.5 motion-safe:animate-pulse">
      <div className="h-11 max-w-60 flex-1 rounded-full bg-muted" />
      <div className="size-11 rounded-full bg-muted @min-[25rem]:w-44" />
      <div className="size-11 rounded-full bg-muted" />
    </div>
  );
}
