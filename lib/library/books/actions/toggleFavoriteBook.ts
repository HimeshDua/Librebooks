'use server';

import {createClient} from '@/lib/supabase/server';
import {z} from 'zod';
import {bookIdSchema, favoriteUserIdSchema} from '../favorites/schemas';

const favoriteChangeSchema = z.object({
  userId: favoriteUserIdSchema,
  bookId: bookIdSchema,
  favorite: z.boolean(),
});

export async function toggleFavoriteBook(input: z.input<typeof favoriteChangeSchema>) {
  const change = favoriteChangeSchema.safeParse(input);
  if (!change.success) return {error: 'Invalid favorite change.'};

  const {userId, bookId, favorite} = change.data;
  const supabase = await createClient();
  const {data: auth} = await supabase.auth.getUser();
  if (auth.user?.id !== userId) return {error: 'Your session has changed.'};

  const row = {user_id: auth.user.id, book_id: bookId};
  const write = favorite
    ? await supabase.from('favorite').insert(row)
    : await supabase.from('favorite').delete().match(row).select('book_id');

  if (!write.error && (favorite || write.data?.length)) return {error: null};

  if (favorite ? write.error?.code === '23505' : !write.error) {
    const existing = await supabase.from('favorite').select('book_id').match(row).limit(1);
    if (!existing.error && (existing.data.length > 0) === favorite) return {error: null};
  }

  if (write.error) console.error('[toggleFavoriteBook]', write.error.message);
  return {error: 'Could not update your favorites.'};
}
