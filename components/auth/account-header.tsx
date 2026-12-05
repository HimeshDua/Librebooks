import type {ReactNode} from 'react';
import {Pip} from '@/components/pip';
import {CardHeader} from '@/components/ui/card';

export function AccountHeader({children}: {children: ReactNode}) {
  return (
    <CardHeader className="flex flex-col-reverse items-center justify-between gap-2 text-center min-[400px]:flex-row min-[400px]:gap-3 min-[400px]:text-left">
      <div className="min-w-0 space-y-1">{children}</div>
      <div className="shrink-0"><Pip size={64} /></div>
    </CardHeader>
  );
}
