'use client';

import {getBrowserClient} from '@/lib/supabase/client';
import {queryOptions} from '@tanstack/react-query';
import {addShelfCategories, CATEGORY_QUERY_KEY, CATEGORY_ROW_ID, categoryRowSchema} from './schema';

export const categoryQueryOptions = queryOptions({
  queryKey: CATEGORY_QUERY_KEY,
  staleTime: 5 * 60_000,
  queryFn: async ({signal}) => {
    const {data, error} = await getBrowserClient()
      .from('category')
      .select('categories')
      .eq('id', CATEGORY_ROW_ID)
      .abortSignal(signal)
      .single();

    if (error) throw new Error('Could not load categories', {cause: error});

    const names = new Set<string>();
    addShelfCategories(names, categoryRowSchema.parse(data).categories);
    return [...names];
  },
});
