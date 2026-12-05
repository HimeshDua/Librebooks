import {Suspense} from 'react';
import Link from 'next/link';
import {hasSupabaseConfig} from '@/lib/supabase/config';
import {EnvVarWarning} from '../auth/env-var-warning';
import {ThemeToggleButton} from '../essentials/toggle-theme-button';
import {getCurrentUser} from '@/lib/auth/current-user';
import HeaderDrawer from './header-drawer';
import {BrandLogo} from '@/components/brand-logo';
import SearchBar from './search-bar';
import {UserBar} from '../auth/menu/user-bar';
import {NavigationLinks} from './navigation-links';
import s from './header.module.css';

export default async function Header() {
  if (!hasSupabaseConfig) return <EnvVarWarning />;
  const user = await getCurrentUser();

  return (
    <header id="header" className={s.header}>
      <div className={s.inner}>
        <Link prefetch href="/" aria-label="Readhanded home" className={s.brand}>
          <BrandLogo />
          Readhanded
        </Link>
        <Suspense>
          <NavigationLinks />
        </Suspense>
        <div className={s.tools}>
          <SearchBar />
          <ThemeToggleButton />
          <div className={s.account}>
            <UserBar user={user} />
          </div>
          <div className={s.menu}>
            <HeaderDrawer guest={!user} />
          </div>
        </div>
      </div>
    </header>
  );
}
