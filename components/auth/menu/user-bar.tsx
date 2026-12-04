'use client';
import {Button} from '../../ui/button';
import Link from 'next/link';
import type {User} from '@supabase/supabase-js';
import {UserMenuSkeleton} from '../../skeletons/user-menu';
import {useFavorite} from '@/store';
import {useIsMobile} from '@/hooks/useIsMobile';
import {UserMenuWithBadge} from './user-menu-badge';

export function UserBar({user}: {user: User | null}) {
  const favoriteCount = useFavorite(f => f.favorites).size;
  const isMobile = useIsMobile();

  if (isMobile === null) return <UserMenuSkeleton />;
  return !!user ? (
    <UserMenuWithBadge user={user} favoriteCount={favoriteCount} isMobile={isMobile} />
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
