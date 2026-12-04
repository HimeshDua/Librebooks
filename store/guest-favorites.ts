'use client';

import {create} from 'zustand';
import {persist} from 'zustand/middleware';
import {z} from 'zod';
import {bookIdsSchema} from '@/lib/library/books/favorites/schemas';

type GuestFavoritesStore = {
  ids: number[];
  toggle: (id: number) => void;
};

const guestFavoritesSchema = z.object({ids: bookIdsSchema});

export const useGuestFavorites = create<GuestFavoritesStore>()(
  persist(
    set => ({
      ids: [],
      toggle: id =>
        set(({ids}) => ({
          ids: ids.includes(id) ? ids.filter(bookId => bookId !== id) : [...ids, id],
        })),
    }),
    {
      name: 'guest-favorites-list',
      partialize: ({ids}) => ({ids}),
      merge: (persisted, current) => {
        const result = guestFavoritesSchema.safeParse(persisted);
        return result.success ? {...current, ids: [...new Set(result.data.ids)]} : current;
      },
    }
  )
);
