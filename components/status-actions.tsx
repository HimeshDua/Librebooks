'use client';

import Link from 'next/link';
import type {ReactNode} from 'react';
import {Button, buttonVariants} from '@/components/ui/button';
import {cn} from '@/lib/utils';

export function ReloadButton() {
  return (
    <Button className="h-11 px-5" onClick={() => window.location.reload()}>
      Try again
    </Button>
  );
}

export function StatusLink({href, children, secondary, reload}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
  reload?: boolean;
}) {
  const className = cn(buttonVariants({variant: secondary ? 'outline' : 'default'}), 'h-11 px-5');
  // The root error boundary must work even if the app router failed.
  if (reload) return <a href={href} className={className}>{children}</a>;
  return <Link href={href} className={className}>{children}</Link>;
}
