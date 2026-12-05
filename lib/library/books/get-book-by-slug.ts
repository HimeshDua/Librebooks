import 'server-only';
import {cache} from 'react';
import {unstable_cache} from 'next/cache';
import {z} from 'zod';
import {publicSupabase} from '@/lib/supabase/public';
import {CATALOG_CACHE_TAG, LIBRARY_CONFIG} from '../catalog/config';
import {bookDetailSchema} from './detail-schema';

const slugSchema = z.string().trim().min(1).max(256);

const getCachedBook = unstable_cache(
  async (slug: string) => {
    const {data, error} = await publicSupabase
      .from('book')
      .select('id,gutenberg_id,slug,title,author,languages,summaries,bookshelves,cover_url,epub_url,pdf_url,download_count,source,copyright')
      .eq('slug', slug)
      .maybeSingle();
    if (error) throw new Error('Could not load book details.', {cause: error});
    return data === null ? null : bookDetailSchema.parse(data);
  },
  ['book-detail-by-slug'],
  {revalidate: LIBRARY_CONFIG.CACHE_REVALIDATE, tags: [CATALOG_CACHE_TAG]}
);

export const getBookBySlug = cache(async (slug: string) => {
  const input = slugSchema.safeParse(slug);
  return input.success ? getCachedBook(input.data) : null;
});
