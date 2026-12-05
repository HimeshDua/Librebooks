'use client';

import Link from 'next/link';
import {BookCover} from '@/components/book/book-cover';
import {Button} from '@/components/ui/button';
import {Card, CardContent} from '../ui/card';
import {useFavoriteBooks} from '@/lib/library/books/favorites/queries';
import {useFavoritesUserId} from '@/components/auth/favorites-auth-provider';
import FavoritesBlockSkeleton from '../skeletons/favorites-block';
import {HugeiconsIcon} from '@hugeicons/react';
import {Heart, LibraryBig} from '@hugeicons/core-free-icons';

export default function FavoritesBlock({userId: serverUserId}: {userId: string | null}) {
  const userId = useFavoritesUserId(serverUserId);
  const favorites = useFavoriteBooks(userId);
  if (favorites.isPending && favorites.isEnabled) return <FavoritesBlockSkeleton />;

  if (favorites.isError && !favorites.data) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh] w-full text-center px-6">
        <h1 className="sr-only">Your Favorites</h1>
        <p role="alert" className="text-muted-foreground mb-4">Could not load your favorites.</p>
        <Button onClick={() => favorites.refetch()}>Try again</Button>
      </div>
    );
  }

  const books = favorites.data;
  if (!books?.length) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh] w-full text-center px-6">
        <HugeiconsIcon icon={Heart} className="size-12 text-red-500 mb-3" aria-hidden="true" />

        <h1 className="text-2xl font-bold">No Favorite Books Yet</h1>
        <p className="text-muted-foreground mt-2 mb-4">Start exploring and add some favorites.</p>
        <Button
          nativeButton={false}
          render={<Link href="/library">Browse Library</Link>}
          className="rounded-full px-6"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full py-10 px-4 mx-auto">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between mb-8">
          <h1 className="text-3xl font-bold flex gap-2">
            <HugeiconsIcon icon={LibraryBig} aria-hidden="true" /> Your Favorites
          </h1>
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
