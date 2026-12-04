import {getFavoriteBooks} from '@/lib/library/books/favorites/get-favorite-books';
import {getFavoriteIds} from '@/lib/library/books/favorites/get-favorite-ids';
import {readFavoritesResponse} from '@/lib/library/books/favorites/read-response';
import {createClient} from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export function GET(request: Request) {
  return readFavoritesResponse(request, async () => {
    const supabase = await createClient();
    const {data: {user}} = await supabase.auth.getUser();
    if (!user) return null;

    return {
      userId: user.id,
      read: (view, signal) =>
        view === 'ids'
          ? getFavoriteIds(supabase, user.id, signal)
          : getFavoriteBooks(supabase, user.id, signal),
    };
  });
}
