'use client';

import {FavoritesAuthProvider} from '@/components/auth/favorites-auth-provider';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {useState, type ReactNode} from 'react';

export function QueryProvider({children}: {children: ReactNode}) {
  const [client] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {staleTime: 60_000, retry: 1},
      mutations: {retry: false},
    },
  }));

  return (
    <QueryClientProvider client={client}>
      <FavoritesAuthProvider>{children}</FavoritesAuthProvider>
    </QueryClientProvider>
  );
}
