'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useSyncExternalStore} from 'react';
import {getLastBook, subscribeToProgress} from '@/lib/reader/progress';
import s from './header.module.css';

const serverSnapshot = () => null;

export function NavigationLinks({onNavigate}: {onNavigate?: () => void}) {
  const path = usePathname();
  const lastBook = useSyncExternalStore(subscribeToProgress, getLastBook, serverSnapshot);
  const section = path.startsWith('/book/') && path !== '/book/favorites' ? '/library' : path;
  const drawer = !!onNavigate;

  return (
    <nav aria-label="Main navigation" className={drawer ? s.drawerLinks : s.links}>
      {drawer && <Link href="/" onNavigate={onNavigate} aria-current={path === '/' ? 'page' : undefined}>Home</Link>}
      <Link href="/library" onNavigate={onNavigate}
        aria-current={path === '/library' ? 'page' : section === '/library' ? 'location' : undefined}>
        Browse
      </Link>
      <Link href="/book/favorites" onNavigate={onNavigate}
        aria-current={path === '/book/favorites' ? 'page' : undefined}>
        Favorites
      </Link>
      {lastBook && (
        <Link href={`/read/${lastBook}`} prefetch={false} onNavigate={onNavigate} className={s.resume}>
          <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" aria-hidden="true">
            <path d="M2 2a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v15l-6-4-6 4z" />
          </svg>
          Continue reading
        </Link>
      )}
      {drawer && <Link href="/about" onNavigate={onNavigate} aria-current={path === '/about' ? 'page' : undefined}>About</Link>}
    </nav>
  );
}
