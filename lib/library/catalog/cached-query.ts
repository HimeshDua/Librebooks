import {unstable_cache} from 'next/cache';
import {CATALOG_CACHE_TAG, LIBRARY_CONFIG} from './config';
import {fetchBooksDirectly} from './query';

export const getCachedBooks = unstable_cache(fetchBooksDirectly, ['library-books'], {
  revalidate: LIBRARY_CONFIG.CACHE_REVALIDATE,
  tags: [CATALOG_CACHE_TAG],
});
