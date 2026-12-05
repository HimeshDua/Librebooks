'use client';

import {useState} from 'react';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '../ui/drawer';
import {Button} from '../ui/button';
import Link from 'next/link';
import {HugeiconsIcon} from '@hugeicons/react';
import {BrandLogo} from '@/components/brand-logo';
import {X} from '@hugeicons/core-free-icons';

function HeaderDrawer() {
  const [open, setOpen] = useState(false);

  return (
    <Drawer open={open} onOpenChange={setOpen} autoFocus>
      <DrawerTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open menu">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
            <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </Button>
      </DrawerTrigger>

      <DrawerContent aria-describedby={undefined} className="w-full overflow-y-auto p-4">
        <DrawerHeader className="flex-row items-center justify-between">
          <DrawerTitle className="flex items-center gap-2 font-semibold text-lg">
            <BrandLogo /> Readhanded menu
          </DrawerTitle>
          <DrawerClose asChild>
            <Button variant="ghost" size="icon" aria-label="Close menu">
              <HugeiconsIcon icon={X} className="size-5" aria-hidden="true" />
            </Button>
          </DrawerClose>
        </DrawerHeader>

        <nav aria-label="Main navigation" className="mt-4 flex flex-col gap-4">
          <Link
            href="/"
            onNavigate={() => setOpen(false)}
            className="text-sm font-medium py-2 hover:text-primary transition-colors"
          >
            Go Home
          </Link>
          <Link
            prefetch={true}
            href="/library"
            onNavigate={() => setOpen(false)}
            className="text-sm font-medium py-2 hover:text-primary transition-colors"
          >
            Browse Books
          </Link>
          <Link
            prefetch
            href="/book/favorites"
            onNavigate={() => setOpen(false)}
            className="text-sm font-medium py-2 hover:text-primary transition-colors"
          >
            Your Favorites
          </Link>
          <Link
            prefetch
            href="/about"
            onNavigate={() => setOpen(false)}
            className="text-sm font-medium py-2 hover:text-primary transition-colors"
          >
            Know About Us
          </Link>
        </nav>
      </DrawerContent>
    </Drawer>
  );
}

export default HeaderDrawer;
