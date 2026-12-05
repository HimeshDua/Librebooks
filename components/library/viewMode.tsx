'use client';

import {cn} from '@/lib/utils';
import {useViewMode} from '@/store';
import {changeBookView} from './change-book-view';
import {Button} from '../ui/button';
import {HugeiconsIcon} from '@hugeicons/react';
import {Grid3x3, List} from '@hugeicons/core-free-icons';

export function ViewModeToggle({className}: {className?: string}) {
  const mode = useViewMode(m => m.mode);

  return (
    <div
      role="group"
      aria-label="Book view"
      className={cn(
        className,
        'flex items-center border border-border rounded-full p-1 bg-background'
      )}
    >
      <Button
        type="button"
        onClick={() => changeBookView('GRID')}
        variant={mode === 'GRID' ? 'default' : 'outline'}
        size="icon"
        className={cn('p-2 transition-colors', 'rounded-r-none duration-150')}
        title="Grid view"
        aria-label="Grid view"
        aria-pressed={mode === 'GRID'}
      >
        <HugeiconsIcon icon={Grid3x3} className="size-4" aria-hidden="true" />
      </Button>
      <Button
        type="button"
        onClick={() => changeBookView('COMPACT')}
        variant={mode === 'GRID' ? 'outline' : 'default'}
        size="icon"
        className={cn('p-2 transition-colors', 'rounded-l-none duration-150')}
        title="Compact view"
        aria-label="Compact view"
        aria-pressed={mode === 'COMPACT'}
      >
        <HugeiconsIcon icon={List} className="size-4" aria-hidden="true" />
      </Button>
    </div>
  );
}
