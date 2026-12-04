import type {CurrentUser} from '@/lib/auth/current-user';
import {FavoriteCountBadge} from './favorite-count-badge';
import {UserMenu} from './user-menu';

type Props = {
  user: CurrentUser;
  favoriteCount: number;
  isMobile: boolean;
};

export function UserMenuWithBadge({user, favoriteCount, isMobile}: Props) {
  return (
    <div className="relative">
      <UserMenu user={user} favoriteCount={favoriteCount} isMobile={isMobile} />
      <FavoriteCountBadge count={favoriteCount} />
    </div>
  );
}
