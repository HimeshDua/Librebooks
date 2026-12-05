'use client';

import {HugeiconsIcon} from '@hugeicons/react';
import {Button} from '../ui/button';
import {useTheme} from 'next-themes';
import {Moon, Sun} from '@hugeicons/core-free-icons';

export function ThemeToggleButton() {
  const {resolvedTheme, setTheme} = useTheme();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      title="Toggle theme"
      className="h-9 w-9 rounded-full hover:bg-muted transition"
    >
      <HugeiconsIcon icon={Moon} className="w-4 h-4 dark:hidden" aria-hidden="true" />
      <HugeiconsIcon icon={Sun} className="hidden w-4 h-4 dark:block" aria-hidden="true" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
