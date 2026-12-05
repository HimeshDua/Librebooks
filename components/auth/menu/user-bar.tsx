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
  ) : <GuestActions />;
}

export function GuestActions({onNavigate}: {onNavigate?: () => void}) {
  return (
    <div className={onNavigate ? 'mt-4 flex justify-center gap-4 border-t pt-4 sm:hidden' : 'hidden items-center gap-2 sm:flex'}>
      <Button
        nativeButton={false}
        render={
          <Link onNavigate={onNavigate} prefetch href="/auth/login">
            Log In
          </Link>
        }
        variant="ghost"
        className="h-10 px-3 sm:h-9"
      />
      <Button
        nativeButton={false}
        render={
          <Link onNavigate={onNavigate} prefetch href="/auth/sign-up">
            Sign Up
          </Link>
        }
        className="h-10 px-4 font-semibold sm:h-9"
      />
    </div>
  );
}
