import {z} from 'zod';
import {LIBRARY_CONFIG} from './config.ts';

export const ALL_CATEGORIES = 'All';
export const MAX_SEARCH_LENGTH = 200;

const textInput = z.string().trim().regex(/^[^\p{Cc}]*$/u);

export const searchQuerySchema = textInput.max(MAX_SEARCH_LENGTH).catch('');

export const categoryNameSchema = textInput
  .transform(value => value.replace(/^Category:\s*/i, '').trim())
  .pipe(z.string().min(1).max(200));

const libraryParamsSchema = z.object({
  page: z
    .string()
    .regex(/^\d+$/)
    .transform(Number)
    .pipe(z.int().positive().max(Math.floor(2_147_483_647 / LIBRARY_CONFIG.PAGE_SIZE)))
    .catch(1),
  q: searchQuerySchema,
  category: categoryNameSchema.catch(ALL_CATEGORIES),
});

export type LibraryParams = z.output<typeof libraryParamsSchema>;

export function parseLibraryParams(params: Record<string, string | string[] | undefined>) {
  return libraryParamsSchema.parse(params);
}

export function libraryHref({page, q, category}: LibraryParams) {
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (category !== ALL_CATEGORIES) params.set('category', category);
  if (page > 1) params.set('page', String(page));

  const search = params.toString();
  return search ? `/library?${search}` : '/library';
}
