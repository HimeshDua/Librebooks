import {z} from 'zod';
import {searchQuerySchema} from './params.ts';

export const QUICK_SEARCH_MIN_LENGTH = 2;
export const QUICK_SEARCH_LIMIT = 7;

export const quickSearchRows = z.array(z.object({
  slug: z.string().min(1),
  title: z.string(),
  author: z.string().nullish().transform(author => author ?? 'Unknown'),
  cover_url: z.string().nullish().transform(cover => cover ?? null),
})).max(QUICK_SEARCH_LIMIT);

export type QuickSearchBook = z.infer<typeof quickSearchRows>[number];

export function normalizeQuickSearch(query: string) {
  return searchQuerySchema.parse(query).toLowerCase();
}
