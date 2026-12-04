import 'server-only';
import {cache} from 'react';
import {z} from 'zod';
import {publicSupabase} from '@/lib/supabase/public';
import {bookDetailSchema} from './detail-schema';

const slugSchema = z.string().trim().min(1).max(256);

export const getBookBySlug = cache(async (slug: string) => {
  const input = slugSchema.safeParse(slug);
  if (!input.success) return null;
  const {data, error} = await publicSupabase.from('book')
    .select('id,gutenberg_id,slug,title,author,languages,summaries,bookshelves,cover_url,epub_url,pdf_url,download_count,source,copyright')
    .eq('slug', input.data).maybeSingle();
  if (error) throw new Error('Could not load book details.', {cause: error});
  return data === null ? null : bookDetailSchema.parse(data);
});
