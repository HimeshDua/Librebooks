import FavoritesBlock from '@/components/favoritism/favorites-block';
import {getCurrentUser} from '@/lib/auth/current-user';
import type {Metadata} from 'next';

export const metadata: Metadata = {
  title: 'Favorites',
  description: 'Find the books you’ve saved on Readhanded.',
  robots: {index: false, follow: false},
};

export default async function FavoritesPage() {
  const user = await getCurrentUser();
  return <FavoritesBlock userId={user?.id ?? null} />;
}
