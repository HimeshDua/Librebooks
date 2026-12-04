'use client';

import {useQuery} from '@tanstack/react-query';
import {z} from 'zod';
import {type FavoriteBook, bookIdsSchema, favoriteBookSchema} from './schemas';
import {BOOK_PAGE_SIZE, readBookPages} from './pages';
import {useGuestFavorites} from '@/store/guest-favorites';

const emptyIds: number[] = [];
const favoriteBooksSchema = z.array(favoriteBookSchema);
const favoriteIdsResponseSchema = z.object({data: bookIdsSchema});
const favoriteBooksResponseSchema = z.object({data: favoriteBooksSchema});

async function fetchAccountFavorites(view: 'ids' | 'books', userId: string, signal: AbortSignal) {
  const response = await fetch(`/api/favorites?view=${view}`, {
    headers: {'X-Expected-User-Id': userId},
    cache: 'no-store',
    signal,
  });
  if (!response.ok) throw new Error('Could not load your favorites.');

  const payload: unknown = await response.json();
  return payload;
}

export const accountFavoritesKey = (userId: string | null) =>
  ['favorites', 'account', userId] as const;

export const favoriteIdsKey = (userId: string | null) =>
  [...accountFavoritesKey(userId), 'ids'] as const;

export const accountSuggestionsKey = (userId: string | null) => ['suggestions', userId] as const;

export function useFavoriteIds(userId: string | null) {
  const guestIds = useGuestFavorites(state => (userId ? emptyIds : state.ids));
  const account = useQuery({
    queryKey: favoriteIdsKey(userId),
    enabled: userId !== null,
    queryFn: async ({signal}) => {
      if (!userId) throw new Error('Sign in to view account favorites.');
      const result = await fetchAccountFavorites('ids', userId, signal);
      return favoriteIdsResponseSchema.parse(result).data;
    },
  });

  return {
    ids: userId ? (account.data ?? emptyIds) : guestIds,
    isPending: userId !== null && account.isPending,
    hasError: userId !== null && account.isError && !account.data,
    refetch: account.refetch,
  };
}

export function useFavoriteBooks(userId: string | null) {
  const guestIds = useGuestFavorites(state => (userId ? emptyIds : state.ids));
  return useQuery({
    queryKey: userId
      ? [...accountFavoritesKey(userId), 'books']
      : ['favorites', 'guest', 'books', guestIds],
    enabled: userId !== null || guestIds.length > 0,
    queryFn: async ({signal}) => {
      if (userId) {
        const result = await fetchAccountFavorites('books', userId, signal);
        return favoriteBooksResponseSchema.parse(result).data;
      }

      const {publicSupabase} = await import('@/lib/supabase/public');
      const books = new Map<number, FavoriteBook>();
      for (let start = 0; start < guestIds.length; start += BOOK_PAGE_SIZE) {
        const pageIds = guestIds.slice(start, start + BOOK_PAGE_SIZE);
        const pages = readBookPages(async (offset, end) => {
          const {count, data, error} = await publicSupabase
            .from('book')
            .select('id,slug,title,author,cover_url', offset === 0 ? {count: 'exact'} : undefined)
            .in('id', pageIds)
            .order('id')
            .range(offset, end)
            .abortSignal(signal);
          if (error) throw new Error('Could not load your favorites.');

          return {rows: favoriteBooksSchema.parse(data), count};
        });

        for await (const rows of pages) {
          for (const book of rows) books.set(book.id, book);
        }
      }
      return [...guestIds].reverse().flatMap(id => books.get(id) ?? []);
    },
  });
}
