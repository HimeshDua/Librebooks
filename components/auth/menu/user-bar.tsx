'use client';
import {Button} from '../../ui/button';
import Link from 'next/link';
import type {CurrentUser} from '@/lib/auth/current-user';
import {useEffect} from 'react';
import {useRouter} from 'next/navigation';
import {UserMenuSkeleton} from '../../skeletons/user-menu';
import {useFavoriteIds} from '@/lib/library/books/favorites/queries';
import {useFavoritesUserId} from '../favorites-auth-provider';
import {useIsMobile} from '@/hooks/useIsMobile';
import {UserMenuWithBadge} from './user-menu-badge';

export function UserBar({user}: {user: CurrentUser | null}) {
  const router = useRouter();
  const serverUserId = user?.id ?? null;
  const userId = useFavoritesUserId(serverUserId);
  const menuUser = user?.id === userId ? user : null;
  const favoriteCount = useFavoriteIds(menuUser?.id ?? null).ids.length;
  const isMobile = useIsMobile();

  useEffect(() => {
    if (userId !== serverUserId) router.refresh();
  }, [router, serverUserId, userId]);

  if (isMobile === null) return <UserMenuSkeleton />;

  return menuUser ? (
    <UserMenuWithBadge user={menuUser} favoriteCount={favoriteCount} isMobile={isMobile} />
  ) : (
    <div className="flex items-center gap-2">
      <Button
        nativeButton={false}
        render={
          <Link prefetch href="/auth/login">
            Log In
          </Link>
        }
        variant="ghost"
        className="px-1 sm:px-3"
      />
      <Button
        nativeButton={false}
        render={
          <Link prefetch href="/auth/sign-up">
            Sign Up
          </Link>
        }
        className="rounded-full font-semibold"
      />
    </div>
  );
}
