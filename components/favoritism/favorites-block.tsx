'use client';

import Link from 'next/link';
import {BookCover} from '@/components/book/book-cover';
import {Button} from '@/components/ui/button';
import {Card, CardContent} from '../ui/card';
import {useFavoriteBooks} from '@/lib/library/books/favorites/queries';
import {useFavoritesUserId} from '@/components/auth/favorites-auth-provider';
import FavoritesBlockSkeleton from '../skeletons/favorites-block';
import {StatusLink, StatusPage} from '@/components/status-page';
import {Pip} from '@/components/pip';

export default function FavoritesBlock({userId: serverUserId}: {userId: string | null}) {
  const userId = useFavoritesUserId(serverUserId);
  const favorites = useFavoriteBooks(userId);
  if (favorites.isPending && favorites.isEnabled) return <FavoritesBlockSkeleton />;

  if (favorites.isError && !favorites.data) {
    return (
      <StatusPage
        label="Favorites"
        title="Your shelf couldn’t load"
        description={<span role="alert">We couldn’t retrieve your saved books. Please try again.</span>}
      >
        <Button className="h-11 px-5" disabled={favorites.isFetching} onClick={() => favorites.refetch()}>
          {favorites.isFetching ? 'Trying again…' : 'Try again'}
        </Button>
        <StatusLink href="/library" secondary>Browse the library</StatusLink>
      </StatusPage>
    );
  }

  const books = favorites.data;
  if (!books?.length) {
    return (
      <StatusPage
        label="Favorites"
        title="Save your first book"
        description="Tap the heart on a book to keep it here for later."
      >
        <StatusLink href="/library">Explore the library</StatusLink>
      </StatusPage>
    );
  }

  return (
    <div className="min-h-screen w-full py-10 px-4 mx-auto">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between mb-8">
          <div className="flex items-center gap-3">
            <Pip size={60} />
            <h1 className="text-3xl font-bold">Your Favorites</h1>
          </div>
        </div>
        <ul role="list" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {books.map((book, idx) => (
            <li key={book.slug} className="min-w-0">
              <Card className="h-full p-0">
                <Link
                  href={`/book/${book.slug}`}
                  className="block h-full rounded-xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
                >
                  <div className="relative aspect-3/4 bg-muted">
                    <BookCover
                      loading={idx < 4 ? 'eager' : 'lazy'}
                      src={book.cover_url}
                      fill
                      sizes="(min-width: 1280px) 273px, (min-width: 1024px) 233px, (min-width: 768px) 232px, (min-width: 640px) 179px, calc(50vw - 42px)"
                      className="object-cover"
                    />
                  </div>
                  <CardContent className="p-3">
                    <h2 className="font-semibold truncate">{book.title || 'Untitled book'}</h2>
                    <p className="text-xs text-muted-foreground truncate">
                      {book.author || 'Unknown'}
                    </p>
                  </CardContent>
                </Link>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
