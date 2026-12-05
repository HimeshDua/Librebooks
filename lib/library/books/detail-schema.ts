import {z} from 'zod';

const strings = z.array(z.string()).nullish().transform(value => value ?? []);
// A missing or unsupported link should disable only that book action.
const optionalUrl = z.httpUrl().optional().catch(undefined);

export const bookDetailSchema = z.object({
  id: z.int().positive(),
  gutenberg_id: z.int().positive().nullish(),
  slug: z.string().min(1),
  title: z.string(),
  author: z.string().nullish().transform(value => value ?? 'Unknown'),
  languages: strings,
  summaries: strings,
  bookshelves: strings,
  cover_url: z.string().optional().catch(undefined),
  epub_url: optionalUrl,
  pdf_url: optionalUrl,
  download_count: z.int().nonnegative().nullish(),
  source: z.string().nullish(),
  copyright: z.boolean().nullish(),
});
