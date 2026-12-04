'use client';

import ToggleFavoriteBook from '@/components/favoritism/toggle-favorite-book';
import {useFavoritesUserId} from '@/components/auth/favorites-auth-provider';
import {SuggestedBooksSkeleton} from '@/components/skeletons/suggested-books';
import {blurDataUrl} from '@/data';
import {getSuggestedBooks, SUGGESTED_BOOK_COUNT} from '@/lib/library/books/actions/get-suggested-book';
import {accountSuggestionsKey, useFavoriteIds} from '@/lib/library/books/favorites/queries';
import {useQuery} from '@tanstack/react-query';
import Image from 'next/image';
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
      <h2 className="text-3xl font-medium md:text-3xl tracking-tighter">You might also like</h2>

      <ul className={`grid ${gridCols} gap-4 md:gap-5 lg:gap-6`}>
        {books.map((book, index) => (
          <li
            key={book.id}
            className="group relative min-h-24 h-full w-full min-w-12 opacity-0 fade-in"
            style={{'--i': index} as React.CSSProperties}
          >
            <ToggleFavoriteBook
              minimal
              title="Add To Favorite"
              variant="secondary"
              userId={serverUserId}
              bookId={book.id}
              bookTitle={book.title}
              containerClassName="bg-secondary/40 hover:bg-secondary/50 border border-accent/50 size-8 sm:size-9"
              className="size-8 sm:size-9"
            />

            <Link href={`/book/${book.slug}`}>
              <div className="relative aspect-3/4 rounded-2xl overflow-hidden border">
                <Image
                  src={book.cover_url || '/default-book-cover.jpg'}
                  alt={book.title}
                  placeholder="blur"
                  blurDataURL={blurDataUrl}
                  fill
                  sizes="(max-width: 480px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover"
                />
              </div>

              <p className="mt-3 text-sm font-medium line-clamp-2">{book.title}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
