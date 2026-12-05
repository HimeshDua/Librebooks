'use client';

import {layoutClasses} from '@/components/library/book-layout';
import {useViewMode} from '@/store';

export function BookDisplaySkeleton() {
  const mode = useViewMode(state => state.mode);
  const compact = mode === 'COMPACT';

  return (
    <>
      <p role="status" className="sr-only">Loading books…</p>
      <div aria-hidden="true" className={layoutClasses[mode]}>
        {Array.from({length: 12}, (_, index) => (
          <div key={index} className={compact ? 'flex items-center gap-4 border border-transparent px-2 py-1' : undefined}>
            <div className={compact ? 'h-16 w-12 rounded-md bg-primary/5' : 'aspect-3/4 rounded-lg bg-primary/5'} />
            <div className={compact ? 'flex-1' : 'p-3'}>
              <div className="my-1 h-3 w-3/4 rounded bg-primary/10" />
              <div className="mt-3 h-2.5 w-1/2 rounded bg-primary/5" />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
