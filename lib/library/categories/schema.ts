import {z} from 'zod';
import {ALL_CATEGORIES, categoryNameSchema} from '../catalog/params';

export const CATEGORY_ROW_ID = 1;
export const CATEGORY_QUERY_KEY = ['library', 'categories'] as const;
export const categoryRowSchema = z.object({categories: z.array(z.string())});

export function addShelfCategories(names: Set<string>, shelves: string[]) {
  for (const shelf of shelves) {
    const name = categoryNameSchema.safeParse(shelf);
    if (name.success && name.data !== ALL_CATEGORIES) names.add(name.data);
  }
}
