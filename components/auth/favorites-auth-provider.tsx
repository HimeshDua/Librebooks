'use client';

import {getBrowserClient} from '@/lib/supabase/client';
import {hasSupabaseConfig} from '@/lib/supabase/config';
import {useQueryClient} from '@tanstack/react-query';
import {usePathname, useRouter} from 'next/navigation';
import {createContext, type ReactNode, useContext, useEffect, useRef, useState} from 'react';

const FavoritesAuthContext = createContext<{
  userId: string | null | undefined;
  refreshSession: () => void;
}>({userId: undefined, refreshSession: () => {}});

export function FavoritesAuthProvider({children}: {children: ReactNode}) {
  const [userId, setUserId] = useState<string | null>();
  const currentUserId = useRef<string | null | undefined>(undefined);
  const refreshSession = useRef<(() => void) | undefined>(undefined);
  const client = useQueryClient();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!hasSupabaseConfig) return;

    const {auth} = getBrowserClient();
    const channel =
      typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel('librebooks-auth');
    let active = true;
    let revision = 0;

    function updateUser(nextUserId: string | null, reload: boolean, broadcast = false) {
      if (currentUserId.current === nextUserId) return;

      const knownUser = currentUserId.current !== undefined;
      currentUserId.current = nextUserId;
      setUserId(nextUserId);
      client.removeQueries({
        predicate: ({queryKey}) =>
          (queryKey[0] === 'favorites' && queryKey[1] === 'account' && queryKey[2] !== nextUserId) ||
          (queryKey[0] === 'suggestions' && queryKey[1] !== null && queryKey[1] !== nextUserId),
      });

      if (knownUser && reload) router.refresh();
      if (knownUser && broadcast) channel?.postMessage('session-changed');
    }

    async function readSession(broadcast: boolean) {
      const requestedRevision = ++revision;
      const {data} = await auth.getSession();
      if (active && requestedRevision === revision) {
        updateUser(data.session?.user.id ?? null, true, broadcast);
      }
    }

    const sync = () => void readSession(true);
    const syncFromOtherTab = () => void readSession(false);
    refreshSession.current = sync;
    channel?.addEventListener('message', syncFromOtherTab);
    window.addEventListener('focus', syncFromOtherTab);

    const {data: {subscription}} = auth.onAuthStateChange((event, session) => {
      revision += 1;
      updateUser(session?.user.id ?? null, event !== 'INITIAL_SESSION');
    });

    return () => {
      active = false;
      refreshSession.current = undefined;
      subscription.unsubscribe();
      window.removeEventListener('focus', syncFromOtherTab);
      channel?.close();
    };
  }, [client, router]);

  useEffect(() => {
    refreshSession.current?.();
  }, [pathname]);

  return (
    <FavoritesAuthContext.Provider
      value={{userId, refreshSession: () => refreshSession.current?.()}}
    >
      {children}
    </FavoritesAuthContext.Provider>
  );
}

export function useFavoritesUserId(serverUserId: string | null) {
  const {userId} = useContext(FavoritesAuthContext);
  return userId === undefined ? serverUserId : userId;
}

export function useRefreshFavoritesSession() {
  return useContext(FavoritesAuthContext).refreshSession;
}
