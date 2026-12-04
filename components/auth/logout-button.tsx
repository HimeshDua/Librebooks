'use client';

import {Button} from '@/components/ui/button';
import {logout} from '@/lib/auth/actions/logout';
import {LogOut} from '@hugeicons/core-free-icons';
import {HugeiconsIcon} from '@hugeicons/react';
import {useMutation} from '@tanstack/react-query';
import {useRouter} from 'next/navigation';
import {toast} from 'sonner';
import {useRefreshFavoritesSession} from './favorites-auth-provider';

export function LogoutButton() {
  const refreshSession = useRefreshFavoritesSession();
  const router = useRouter();
  const signOut = useMutation({
    mutationFn: async () => {
      const {error} = await logout();
      if (error) throw new Error(error);
    },
    onSuccess: () => {
      refreshSession();
      router.replace('/library');
    },
    onError: () => toast.error('Could not log out. Please try again.'),
  });

  return (
    <Button
      onClick={() => signOut.mutate()}
      disabled={signOut.isPending}
      variant="destructive"
      className="w-full flex items-center justify-center gap-2"
    >
      <HugeiconsIcon icon={LogOut} className="size-5" />
      Log Out
    </Button>
  );
}
