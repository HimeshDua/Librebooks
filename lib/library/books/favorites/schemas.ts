import {z} from 'zod';

export const bookIdSchema = z.int().positive();
export const bookIdsSchema = z.array(bookIdSchema);
export const favoriteUserIdSchema = z.uuid();

export const suggestedBookSchema = z.object({
  id: bookIdSchema,
  slug: z.string(),
  title: z.string(),
  cover_url: z.string().nullish(),
});

export const favoriteBookSchema = suggestedBookSchema.extend({author: z.string().nullish()});

export type FavoriteBook = z.infer<typeof favoriteBookSchema>;
