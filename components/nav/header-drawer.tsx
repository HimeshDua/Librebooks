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
import {NavigationLinks} from './navigation-links';
import {GuestActions} from '../auth/menu/user-bar';
import {HugeiconsIcon} from '@hugeicons/react';
import {BrandLogo} from '@/components/brand-logo';
import {X} from '@hugeicons/core-free-icons';

function HeaderDrawer({guest}: {guest: boolean}) {
  const [open, setOpen] = useState(false);

  return (
    <Drawer open={open} onOpenChange={setOpen} autoFocus>
      <DrawerTrigger asChild>
        <Button variant="ghost" size="icon" className="size-10" aria-label="Open menu">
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

        <NavigationLinks onNavigate={() => setOpen(false)} />
        {guest && <GuestActions onNavigate={() => setOpen(false)} />}
      </DrawerContent>
    </Drawer>
  );
}

export default HeaderDrawer;
