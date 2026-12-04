'use client';

import {HugeiconsIcon} from '@hugeicons/react';
import {Button} from '../ui/button';
import {useTheme} from 'next-themes';
import {usePathname, useRouter} from 'next/navigation';
import {Moon, Sun} from '@hugeicons/core-free-icons';
import {toast} from 'sonner';

type Props = {
  updateRenderKey?: () => void;
};

export function ThemeToggleButton({updateRenderKey}: Props) {
  const {resolvedTheme, setTheme} = useTheme();
  const pathname = usePathname();
  const router = useRouter();

  const toggleTheme = () => {
    if (updateRenderKey) updateRenderKey();
    const nextTheme = resolvedTheme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);

    if (pathname.startsWith('/read/')) {
      router.refresh();
      setTimeout(() => {
        toast('Theme updated', {
          description: 'Refresh the page to ensure the book renders correctly with the new theme.',
        });
      }, 100);
    }
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      title="Toggle theme"
      className="h-9 w-9 rounded-full hover:bg-muted transition"
    >
      <HugeiconsIcon icon={Moon} className="w-4 h-4 dark:hidden" aria-hidden="true" />
      <HugeiconsIcon icon={Sun} className="hidden w-4 h-4 dark:block" aria-hidden="true" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
