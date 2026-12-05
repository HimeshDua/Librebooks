'use client';

import {Pip} from '@/components/pip';
import ToggleFavoriteBook from '@/components/favoritism/toggle-favorite-book';
import {useFavoritesUserId} from '@/components/auth/favorites-auth-provider';
import {BookCover} from '@/components/book/book-cover';
import {SuggestedBooksSkeleton} from '@/components/skeletons/suggested-books';
import {getSuggestedBooks, SUGGESTED_BOOK_COUNT} from '@/lib/library/books/actions/get-suggested-book';
import {accountSuggestionsKey, useFavoriteIds} from '@/lib/library/books/favorites/queries';
import {useQuery} from '@tanstack/react-query';
import Link from 'next/link';

type Props = {
  userId: string | null;
  currentBookId: number;
  languages: string[];
};

const gridCols = 'grid-cols-2 min-[480px]:grid-cols-3 lg:grid-cols-6';

export default function SuggestedBookSection({currentBookId, languages, userId: serverUserId}: Props) {
  const userId = useFavoritesUserId(serverUserId);
  const favorites = useFavoriteIds(userId);
  const favoriteIds = [...new Set(favorites.ids)].sort((a, b) => a - b);
  const selectedLanguages = [...new Set(languages)].sort();
  const suggestions = useQuery({
    queryKey: [...accountSuggestionsKey(userId), currentBookId, selectedLanguages, favoriteIds],
    queryFn: ({signal}) =>
      getSuggestedBooks({currentBookId, favoriteIds, languages: selectedLanguages, signal}),
    enabled: !favorites.isPending && !favorites.hasError,
  });

  if (favorites.hasError) return null;
  if (suggestions.isPending) {
    return <SuggestedBooksSkeleton gridCols={gridCols} BOOKS_TO_FETCH={SUGGESTED_BOOK_COUNT} />;
  }

  const books = suggestions.data;
  if (!books?.length) return null;

  return (
    <section className="flex flex-col gap-y-6">
      <div className="flex items-center gap-3">
        <Pip size={52} />
        <h2 className="text-3xl font-medium tracking-tighter">You might also like</h2>
      </div>

      <ul role="list" className={`grid ${gridCols} gap-4 md:gap-5 lg:gap-6`}>
        {books.map((book, index) => (
          <li
            key={book.id}
            className="group relative min-h-24 h-full w-full min-w-12 opacity-0 fade-in"
            style={{'--i': index} as React.CSSProperties}
          >
            <Link
              href={`/book/${book.slug}`}
              className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <div className="relative aspect-3/4 rounded-2xl overflow-hidden border">
                <BookCover
                  src={book.cover_url}
                  fill
                  sizes="(min-width: 1280px) 167px, (min-width: 1024px) 146px, (min-width: 768px) 232px, (min-width: 640px) 182px, (min-width: 480px) calc((100vw - 96px) / 3), calc(50vw - 40px)"
                  className="object-cover"
                />
              </div>

              <p className="mt-3 text-sm font-medium line-clamp-2">{book.title}</p>
            </Link>

            <ToggleFavoriteBook
              minimal
              variant="secondary"
              userId={serverUserId}
              bookId={book.id}
              bookTitle={book.title}
              containerClassName="bg-secondary/40 hover:bg-secondary/50 border border-accent/50 size-8 sm:size-9"
              className="size-8 sm:size-9"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
