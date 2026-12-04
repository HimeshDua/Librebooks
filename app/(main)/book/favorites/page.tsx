import FavoritesBlock from '@/components/favoritism/favorites-block';
import {getCurrentUser} from '@/lib/auth/current-user';

export default async function FavoritesPage() {
  const user = await getCurrentUser();
  return <FavoritesBlock userId={user?.id ?? null} />;
}
