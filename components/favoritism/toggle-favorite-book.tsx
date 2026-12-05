'use client';

import {useIsMutating, useMutation, useQueryClient} from '@tanstack/react-query';
import {Button} from '../ui/button';
import {toast} from 'sonner';
import {cn} from '@/lib/utils';
import {useGuestFavorites} from '@/store/guest-favorites';
import {toggleFavoriteBook} from '@/lib/library/books/actions/toggleFavoriteBook';
import {
  accountFavoritesKey,
  favoriteIdsKey,
  useFavoriteIds,
} from '@/lib/library/books/favorites/queries';
import {HugeiconsIcon} from '@hugeicons/react';
import {Heart, HeartOff} from '@hugeicons/core-free-icons';
import {useFavoritesUserId} from '@/components/auth/favorites-auth-provider';

type Props = {
  userId: string | null;
  bookId: number;
  bookTitle: string;
  title?: string;
  disabled?: boolean;
  minimal?: boolean;
  iconSize?: 'default' | 'sm' | 'icon';
  variant?: 'link' | 'destructive' | 'default' | 'outline' | 'secondary' | 'ghost';
  className?: string;
  containerClassName?: string;
};

type FavoriteChange = {userId: string; bookId: number; bookTitle: string; favorite: boolean};

function updateFavoriteId(ids: number[], bookId: number, favorite: boolean) {
  if (!favorite) return ids.filter(id => id !== bookId);
  return ids.includes(bookId) ? ids : [...ids, bookId];
}

function ToggleFavoriteBook({
  userId: serverUserId,
  bookId,
  bookTitle,
  disabled = false,
  title,
  minimal,
  iconSize = 'default',
  variant = 'destructive',
  className,
  containerClassName,
}: Props) {
  const userId = useFavoritesUserId(serverUserId);
  const favorites = useFavoriteIds(userId);
  const toggleGuestFavorite = useGuestFavorites(state => state.toggle);
  const client = useQueryClient();
  const mutationKey = [...accountFavoritesKey(userId), 'toggle', bookId];
  const isToggling = useIsMutating({mutationKey, exact: true}) > 0;
  const mutation = useMutation({
    mutationKey,
    mutationFn: async ({userId, bookId, favorite}: FavoriteChange) => {
      const {error} = await toggleFavoriteBook({userId, bookId, favorite});
      if (error) throw new Error(error);
    },
    onMutate: async ({userId, bookId, favorite}, {client}) => {
      const queryKey = favoriteIdsKey(userId);
      await client.cancelQueries({queryKey});
      const previousFavorite = client.getQueryData<number[]>(queryKey)?.includes(bookId);
      client.setQueryData<number[]>(queryKey, ids => ids && updateFavoriteId(ids, bookId, favorite));
      return previousFavorite;
    },
    onError: (_error, {userId, bookId}, previousFavorite, {client}) => {
      if (previousFavorite !== undefined) {
        client.setQueryData<number[]>(favoriteIdsKey(userId), ids =>
          ids && updateFavoriteId(ids, bookId, previousFavorite)
        );
      }
      toast.error('Failed to update favorites');
    },
    onSuccess: (_, {favorite, bookTitle}) => {
      toast.success(
        favorite ? `Added "${bookTitle}" to favorites` : `Removed "${bookTitle}" from favorites`
      );
    },
    onSettled: async (_data, _error, {userId}, _previousFavorite, {client}) => {
      const queryKey = accountFavoritesKey(userId);
      if (client.isMutating({mutationKey: queryKey}) === 1) {
        await client.invalidateQueries({queryKey});
      }
    },
  });

  const isFavorite = favorites.ids.includes(bookId);
  const isDisabled = disabled || favorites.isPending || isToggling;
  const actionLabel = favorites.hasError
    ? 'Retry loading favorites'
    : isFavorite
      ? 'Remove from favorites'
      : 'Add to favorites';

  const handleToggleFavorite = () => {
    if (isDisabled || client.isMutating({mutationKey, exact: true}) > 0) return;

    if (favorites.hasError) {
      void favorites.refetch();
      return;
    }

    if (userId) {
      const ids = client.getQueryData<number[]>(favoriteIdsKey(userId));
      if (!ids) return;
      mutation.mutate({userId, bookId, bookTitle, favorite: !ids.includes(bookId)});
      return;
    }

    toggleGuestFavorite(bookId);
    toast.info('Log in to save favorites across devices', {
      description: 'Your current favorites are stored locally',
      action: {
        label: 'Log in',
        onClick: () => {
          window.location.href = '/auth/login';
        },
      },
    });
  };

  if (minimal) {
    const bookActionLabel = favorites.hasError
      ? actionLabel
      : isFavorite
        ? `Remove ${bookTitle} from favorites`
        : `Add ${bookTitle} to favorites`;

    return (
      <Button
        title={!favorites.hasError && title ? title : actionLabel}
        disabled={isDisabled}
        className={cn(
          'transition-all duration-200',
          'absolute top-2 right-2 z-30',
          isDisabled && 'opacity-70 cursor-not-allowed',
          containerClassName,
          className
        )}
        variant={variant}
        size="icon"
        onClick={handleToggleFavorite}
        aria-label={bookActionLabel}
      >
        {isToggling ? (
          <div className="size-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : isFavorite ? (
          <HugeiconsIcon icon={Heart} className="size-4 fill-red-500" />
        ) : (
          <HugeiconsIcon icon={Heart} className="size-4" />
        )}
      </Button>
    );
  }

  return (
    <Button
      title={!favorites.hasError && title ? title : actionLabel}
      disabled={isDisabled}
      className={cn(
        'flex-1 md:w-auto py-4 flex items-center justify-center gap-2 rounded-md border-current/15 shadow-xs transition-all duration-200',
        isDisabled && 'opacity-70 cursor-not-allowed',
        isToggling && 'relative overflow-hidden',
        className
      )}
      variant={variant}
      size={iconSize}
      aria-label={actionLabel}
      onClick={handleToggleFavorite}
    >
      {isToggling ? (
        <>
          <div className="size-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          <span className="hidden md:inline">
            {(mutation.variables?.favorite ?? isFavorite) ? 'Adding...' : 'Removing...'}
          </span>
        </>
      ) : (
        <>
          {isFavorite ? (
            <>
              <HugeiconsIcon icon={HeartOff} className="size-4" />
              <span className="hidden md:inline">Remove from Favorites</span>
            </>
          ) : (
            <>
              <HugeiconsIcon icon={Heart} className="size-4" />
              <span className="hidden md:inline">
                {favorites.hasError ? 'Retry loading favorites' : 'Add to Favorites'}
              </span>
            </>
          )}
        </>
      )}
    </Button>
  );
}

export default ToggleFavoriteBook;
