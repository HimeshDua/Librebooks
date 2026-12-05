'use client';

import {useEffect, useRef} from 'react';
import {HugeiconsIcon} from '@hugeicons/react';
import {Search} from '@hugeicons/core-free-icons';
import {QuickBookSearch} from '@/components/essentials/quick-book-search';
import s from './header.module.css';

export default function SearchBar() {
  const button = useRef<HTMLButtonElement>(null);

  const shortcut = useRef<HTMLElement>(null);

  useEffect(() => {
    if (shortcut.current && /Mac|iPhone|iPad/.test(navigator.platform)) {
      shortcut.current.textContent = '⌘ K';
    }

    function openSearch(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing || event.altKey || event.shiftKey ||
          !(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return;
      if (document.querySelector('[role="dialog"], [aria-modal="true"]')) return;
      event.preventDefault();
      if (!event.repeat) button.current?.click();
    }
    document.addEventListener('keydown', openSearch);
    return () => document.removeEventListener('keydown', openSearch);
  }, []);

  return (
    <QuickBookSearch triggerButton={
      <button ref={button} type="button" className={s.search} aria-label="Open book search" aria-keyshortcuts="Control+K Meta+K">
        <HugeiconsIcon icon={Search} size={18} aria-hidden="true" />
        <span>Search books</span>
        <kbd ref={shortcut} aria-hidden="true">Ctrl K</kbd>
      </button>
    } />
  );
}
