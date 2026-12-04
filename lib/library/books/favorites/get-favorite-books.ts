import 'server-only';

import type {createClient} from '@/lib/supabase/server';
import {z} from 'zod';
import {type FavoriteBook, favoriteBookSchema} from './schemas';
import {readBookPages} from './pages';

const favoriteRowsSchema = z.array(
  z.object({book: z.union([favoriteBookSchema, z.array(favoriteBookSchema)]).nullable()})
);

export async function getFavoriteBooks(
  supabase: Awaited<ReturnType<typeof createClient>>,
  userId: string,
  signal: AbortSignal
) {
  const books = new Map<number, FavoriteBook>();
  const pages = readBookPages(async (start, end) => {
    const {data, error, count} = await supabase
      .from('favorite')
      .select('book(id,slug,title,author,cover_url)', start === 0 ? {count: 'exact'} : undefined)
      .eq('user_id', userId)
      .order('created_at', {ascending: false})
      .order('book_id')
      .range(start, end)
      .abortSignal(signal);
    if (error) throw new Error(error.message);

    return {rows: favoriteRowsSchema.parse(data), count};
  });

  for await (const rows of pages) {
    for (const book of rows.flatMap(({book}) => book ?? [])) books.set(book.id, book);
  }

  return [...books.values()];
}
