import {z} from 'zod';

const webUrl = z.url({protocol: /^https?$/});

const gutenbergBookSchema = z.object({
  id: z.int().positive(),
  title: z.string().trim().min(1),
  authors: z.array(z.object({name: z.string()})),
  summaries: z.array(z.string()).default([]),
  languages: z.array(z.string()),
  bookshelves: z.array(z.string()),
  copyright: z.boolean().nullable(),
  download_count: z.int().nonnegative(),
  formats: z.object({
    'image/jpeg': webUrl.optional(),
    'application/epub+zip': webUrl.optional(),
    'text/html': webUrl.optional(),
  }),
});

export const gutenbergPageSchema = z.object({
  next: webUrl.nullable(),
  results: z.array(gutenbergBookSchema).max(60),
});

export const importRequestSchema = z.object({page: z.int().positive()});

export const importResultSchema = z.object({
  nextPage: z.int().positive().nullable(),
  importedBooksCount: z.int().nonnegative(),
  skippedBooksCount: z.int().nonnegative(),
});
