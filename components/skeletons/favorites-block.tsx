import {LibraryBig} from '@hugeicons/core-free-icons';
import {HugeiconsIcon} from '@hugeicons/react';

export default function FavoritesBlockSkeleton() {
  return (
    <div className="min-h-screen w-full py-10 px-4 mx-auto">
      <p role="status" className="sr-only">Loading favorites…</p>
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between mb-8">
          <div className="flex justify-between mb-8">
            <h1 className="text-3xl font-bold flex gap-2">
              <HugeiconsIcon icon={LibraryBig} aria-hidden="true" /> Your Favorites
            </h1>
          </div>
        </div>

        <div aria-hidden="true" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {Array.from({length: 8}).map((_, index) => (
            <div key={index} className="rounded-2xl overflow-hidden border">
              <div className="relative aspect-3/4 bg-muted motion-safe:animate-pulse" />

              <div className="p-3">
                <div className="h-4 bg-muted rounded motion-safe:animate-pulse mb-2" />
                <div className="h-3 bg-muted/80 rounded motion-safe:animate-pulse w-3/4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
