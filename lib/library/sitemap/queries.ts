import 'server-only';
import {unstable_cache} from 'next/cache';
import {z} from 'zod';
import {publicSupabase} from '@/lib/supabase/public';
import {CATALOG_CACHE_TAG} from '../catalog/config';
import {idsPerSitemap, sitemapIds} from './ranges';


export const getSitemapIds = unstable_cache(async () => {
  const {data, error} = await publicSupabase.from('book')
    .select('id').order('id', {ascending: false}).limit(1).maybeSingle();
  if (error) throw new Error('Could not load sitemap index.', {cause: error});
  return sitemapIds(data ? z.int().positive().parse(data.id) : 0);
}, ['book-sitemap-ids'], {revalidate: 3600, tags: [CATALOG_CACHE_TAG]});

const rows = z.array(z.object({id: z.int().positive(), slug: z.string().min(1)}));

export async function sitemapBooks(shard: number) {
  let cursor = shard * idsPerSitemap;
  const end = cursor + idsPerSitemap;
  const books: z.infer<typeof rows> = [];
  while (cursor < end) {
    const {data, error} = await publicSupabase.from('book').select('id,slug')
      .gt('id', cursor).lte('id', end).order('id').limit(500);
    if (error) throw new Error('Could not load sitemap books.', {cause: error});
    const page = rows.parse(data);
    if (!page.length) break;
    books.push(...page);
    cursor = page[page.length - 1].id;
  }
  return books;
}
