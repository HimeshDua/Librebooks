'use client';

import {queryOptions} from '@tanstack/react-query';
import {publicSupabase} from '@/lib/supabase/public';
import {serializeSearchFilter} from './filters';
import {
  normalizeQuickSearch,
  QUICK_SEARCH_LIMIT,
  QUICK_SEARCH_MIN_LENGTH,
  quickSearchRows,
} from './quick-search-schema';

export type {QuickSearchBook} from './quick-search-schema';

export function quickSearchOptions(input: string) {
  const query = normalizeQuickSearch(input);
  const enabled = query.length >= QUICK_SEARCH_MIN_LENGTH;

  return queryOptions({
    queryKey: ['book-catalog', 'quick-search', query],
    enabled,
    staleTime: 30_000,
    gcTime: 5 * 60_000,
    retry: 1,
    queryFn: async ({signal}) => {
      if (!enabled) return [];

      const {data, error} = await publicSupabase
        .from('book')
        .select('slug,title,author,cover_url')
        .or(serializeSearchFilter(query))
        .order('download_count', {ascending: false, nullsFirst: false})
        .order('id', {ascending: true})
        .limit(QUICK_SEARCH_LIMIT)
        .abortSignal(signal);

      if (error) throw new Error('Could not search books', {cause: error});
      return quickSearchRows.parse(data);
    },
  });
}
