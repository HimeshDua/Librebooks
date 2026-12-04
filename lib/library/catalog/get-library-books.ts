import {LIBRARY_CONFIG} from './config';
import {fetchBooksDirectly} from './query';
import {getCachedBooks} from './cached-query';
import {ALL_CATEGORIES, type LibraryParams} from './params';

export function getLibraryBooks(params: LibraryParams) {
  const {page, q, category} = params;
  const {MAX_CACHED_PAGE, CACHED_CATEGORIES} = LIBRARY_CONFIG;
  const isPopularCategory =
    category === ALL_CATEGORIES || CACHED_CATEGORIES.some(name => name === category);

  return !q && page <= MAX_CACHED_PAGE && isPopularCategory
    ? getCachedBooks(params)
    : fetchBooksDirectly(params);
}
