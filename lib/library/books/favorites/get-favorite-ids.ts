import 'server-only';

import type {createClient} from '@/lib/supabase/server';
import {z} from 'zod';
import {bookIdSchema} from './schemas';
import {readBookPages} from './pages';

const favoriteIdRowsSchema = z.array(z.object({book_id: bookIdSchema}));

export async function getFavoriteIds(
  supabase: Awaited<ReturnType<typeof createClient>>,
  userId: string,
  signal: AbortSignal
) {
  const ids = new Set<number>();
  const pages = readBookPages(async (start, end) => {
    const {data, error, count} = await supabase
      .from('favorite')
      .select('book_id', start === 0 ? {count: 'exact'} : undefined)
      .eq('user_id', userId)
      .order('book_id')
      .range(start, end)
      .abortSignal(signal);
    if (error) throw new Error(error.message);

    return {rows: favoriteIdRowsSchema.parse(data), count};
  });

  for await (const rows of pages) {
    for (const row of rows) ids.add(row.book_id);
  }

  return [...ids];
}
