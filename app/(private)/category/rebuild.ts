'use server';

import {getAdminAccess} from '@/lib/auth/admin';
import {addShelfCategories, CATEGORY_ROW_ID} from '@/lib/library/categories/schema';
import {z} from 'zod';

const shelfRowsSchema = z.array(
  z.object({
    id: z.int().positive(),
    bookshelves: z.array(z.string()).nullable(),
  })
);
const BATCH_SIZE = 500;

export async function rebuildCategories() {
  const access = await getAdminAccess();
  if (access.status !== 'authorized') {
    return {status: 'error', message: 'Administrator access is required.'} as const;
  }

  const {supabase} = access;
  const names = new Set<string>();
  let afterId: number | undefined;

  try {
    while (true) {
      let query = supabase.from('book').select('id, bookshelves').order('id').limit(BATCH_SIZE);
      if (afterId !== undefined) query = query.gt('id', afterId);

      const {data, error} = await query;
      if (error) throw error;

      const rows = shelfRowsSchema.parse(data);
      const lastRow = rows.at(-1);
      if (!lastRow) break;

      for (const row of rows) addShelfCategories(names, row.bookshelves ?? []);
      afterId = lastRow.id;
    }

    if (!names.size) return {status: 'error', message: 'No bookshelves were found.'} as const;

    const categories = [...names].sort((a, b) => a.localeCompare(b));
    const {error} = await supabase
      .from('category')
      .update({categories})
      .eq('id', CATEGORY_ROW_ID)
      .select('id')
      .single();
    if (error) throw error;

    return {status: 'success', categories} as const;
  } catch (error) {
    console.error('Failed to rebuild categories', error);
    return {status: 'error', message: 'Could not update categories. Try again.'} as const;
  }
}
