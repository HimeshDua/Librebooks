'use client';

import {libraryHref, parseLibraryParams} from '@/lib/library/catalog/params';
import {useRouter, useSearchParams} from 'next/navigation';

export function useSearchQuery() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categories = searchParams.getAll('category');

  return (query: string) => {
    const category = categories.length === 1 ? categories[0] : undefined;
    router.push(libraryHref(parseLibraryParams({q: query, category})));
  };
}
