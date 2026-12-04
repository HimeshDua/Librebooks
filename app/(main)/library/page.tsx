import {Separator} from '@/components/ui/separator';
import {ViewModeToggle} from '@/components/library/viewMode';
import {BookDisplay} from '@/components/library/book-display';
import SelectBookCategory from '@/components/book/bookCategory';
import {SearchForm} from '@/components/library/searchForm';
import {PaginationControls} from '@/components/library/pagination-control';
import {BookDisplaySkeleton} from '@/components/skeletons/book-display';
import {getLibraryBooks} from '@/lib/library/catalog/get-library-books';
import {LIBRARY_CONFIG} from '@/lib/library/catalog/config';
import {ALL_CATEGORIES, libraryHref, parseLibraryParams} from '@/lib/library/catalog/params';
import type {Metadata} from 'next';
import {redirect} from 'next/navigation';
import {Suspense} from 'react';
import {LibHeader} from '@/components/library/header';

export const metadata: Metadata = {
  title: 'Free Public Domain Books | ReadHanded Library',
  description:
    'Explore 12000+ free public domain books. Read, download, and discover classic literature, fiction, non-fiction, and academic works. No registration required.',
  keywords: [
    'free books',
    'public domain books',
    'classic literature',
    'free ebooks',
    'online library',
    'project gutenberg books',
    'free reading',
    'digital library',
    'ebook collection',
    'literary classics',
  ],

  openGraph: {
    type: 'website',
    url: `https://${process.env.VERCEL_URL || 'librebooks.vercel.app'}/library`,
    title: 'ReadHanded - Free Public Domain Library',
    description:
      'Discover 12000+ free public domain books. Read online or download instantly. No costs, no registration.',
    siteName: 'ReadHanded',
    images: [
      {
        url: '/og-library.jpg',
        width: 1200,
        height: 630,
        alt: 'ReadHanded - Free Public Domain Books Library',
      },
    ],
    locale: 'en_US',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'ReadHanded - Free Public Domain Library',
    description: 'Explore 12000+ free public domain books. Read instantly in your browser.',
    creator: '@HimeshDua',
    images: ['/og-library.jpg'],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  alternates: {
    canonical: `https://${process.env.VERCEL_URL || 'librebooks.vercel.app'}/library`,
    languages: {
      'en-US': `https://${process.env.VERCEL_URL || 'librebooks.vercel.app'}/library`,
    },
  },

  verification: {google: 'ZqN_pVPqcbynnIC9mI9y7Zk3IDzxfkwuP9hapELyTuU'},

  appLinks: {
    web: {
      url: 'https://librebooks.vercel.app/library',
      should_fallback: true,
    },
  },

  category: 'education',
  classification: 'Digital Library',
};

type LibraryProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function Library({searchParams}: LibraryProps) {
  const params = parseLibraryParams(await searchParams);
  const {page, q: query, category} = params;
  const result = await getLibraryBooks(params).catch(error => {
    console.error('Failed to load the library catalog', error);
    return null;
  });

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-xl text-center">
          <h2 className="text-lg font-semibold mb-2">Failed to load books</h2>
          <p className="text-sm text-destructive">Try refreshing the page.</p>
        </div>
      </div>
    );
  }

  if (result.status === 'page-out-of-range') redirect(libraryHref({...params, page: 1}));

  const {books, count} = result;
  const totalPages = Math.max(1, Math.ceil(count / LIBRARY_CONFIG.PAGE_SIZE));
  const browseHeading = category === ALL_CATEGORIES ? 'Popular Books' : category;

  return (
    <main className="min-h-screen w-full py-6 sm:py-4 px-4 mx-auto">
      <div className="max-w-7xl mx-auto p-0">
        <Suspense>
          <LibHeader />
        </Suspense>
        <section className="mb-8">
          <SearchForm key={query} initialQuery={query} />
        </section>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <h2 className="min-w-0 break-words text-lg font-semibold">
              {query ? `Search results for "${query}"` : browseHeading}
            </h2>
            <span className="px-2 py-1 text-nowrap bg-muted rounded-full text-xs font-medium">
              {count} books
            </span>
          </div>

          <div className="flex items-center gap-3">
            <ViewModeToggle className="order-2 sm:order-1" />
            <SelectBookCategory
              category={category}
              query={query}
              className="w-full sm:w-auto min-w-40"
            />
          </div>
        </div>

        <Separator className="my-5" />

        <Suspense fallback={<BookDisplaySkeleton />}>
          <BookDisplay books={books} query={query} />
        </Suspense>

        {books.length > 0 && (
          <div className="mt-8">
            <PaginationControls
              page={page}
              query={query}
              category={category}
              totalPages={totalPages}
            />
          </div>
        )}
      </div>
    </main>
  );
}
