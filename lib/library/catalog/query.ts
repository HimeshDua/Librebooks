import {publicSupabase} from '@/lib/supabase/public';
import {z} from 'zod';
import {LIBRARY_CONFIG} from './config';
import {serializeSearchFilter, serializeShelfFilter} from './filters';
import {ALL_CATEGORIES, type LibraryParams} from './params';

const catalogRows = z.array(
  z.object({
    id: z.int().positive(),
    slug: z.string().min(1),
    title: z.string(),
    author: z.string().nullish().transform(author => author ?? 'Unknown'),
    cover_url: z.string().nullish().transform(cover => cover ?? null),
    download_count: z.int().nonnegative().nullish().transform(count => count ?? 0),
  })
);

export type CatalogBook = z.infer<typeof catalogRows>[number];

export async function fetchBooksDirectly({page, q, category}: LibraryParams) {
  const {PAGE_SIZE} = LIBRARY_CONFIG;
  const from = (page - 1) * PAGE_SIZE;

  let builder = publicSupabase
    .from('book')
    .select('id, slug, title, author, cover_url, download_count', {count: 'exact'})
    .order('download_count', {ascending: false, nullsFirst: false})
    .order('id', {ascending: true})
    .range(from, from + PAGE_SIZE - 1);

  if (category !== ALL_CATEGORIES) {
    builder = builder.overlaps('bookshelves', serializeShelfFilter(category));
  }

  if (q) {
    builder = builder.or(serializeSearchFilter(q));
  }

  const {data, count, error} = await builder;

  if (error?.code === 'PGRST103' && page > 1) return {status: 'page-out-of-range'} as const;
  if (error) throw new Error('Catalog query failed', {cause: error});

  const books = catalogRows.parse(data);
  if (!books.length && page > 1) return {status: 'page-out-of-range'} as const;
  return {status: 'success', books, count: count ?? 0} as const;
}
