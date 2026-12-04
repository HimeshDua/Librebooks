import {publicSupabase} from '@/lib/supabase/public';
import {z} from 'zod';
import {suggestedBookSchema} from '../favorites/schemas';
import {BOOK_PAGE_SIZE, readBookPages} from '../favorites/pages';

const suggestedBooksSchema = z.array(suggestedBookSchema);
export const SUGGESTED_BOOK_COUNT = 6;

export async function getSuggestedBooks({
  currentBookId,
  favoriteIds,
  languages,
  signal,
}: {
  currentBookId: number;
  favoriteIds: number[];
  languages: string[];
  signal: AbortSignal;
}) {
  const excludedIds = new Set(favoriteIds);
  const pageSize = Math.min(BOOK_PAGE_SIZE, SUGGESTED_BOOK_COUNT + excludedIds.size);
  const pages = readBookPages(async (start, end) => {
    let query = publicSupabase
      .from('book')
      .select('id, slug, title, cover_url')
      .neq('id', currentBookId)
      .order('download_count', {ascending: false})
      .order('id')
      .range(start, end);

    if (languages.length) query = query.overlaps('languages', languages);

    const {data, error} = await query.abortSignal(signal);
    if (error?.code === 'PGRST103' && start > 0) return {rows: []};
    if (error) throw new Error('Could not load suggested books.');

    return {rows: suggestedBooksSchema.parse(data)};
  }, pageSize);

  const books: z.infer<typeof suggestedBooksSchema> = [];
  for await (const rows of pages) {
    for (const book of rows) {
      if (excludedIds.has(book.id)) continue;
      books.push(book);
      if (books.length === SUGGESTED_BOOK_COUNT) return books;
    }
  }

  return books;
}
