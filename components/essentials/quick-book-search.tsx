'use client';

import {Pip} from '@/components/pip';
import {Dialog} from '@base-ui/react/dialog';
import {Search, X} from '@hugeicons/core-free-icons';
import {HugeiconsIcon} from '@hugeicons/react';
import {keepPreviousData, useQuery} from '@tanstack/react-query';
import Link from 'next/link';
import {useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactElement} from 'react';
import {BookCover} from '@/components/book/book-cover';
import {ALL_CATEGORIES, libraryHref, MAX_SEARCH_LENGTH, searchQuerySchema} from '@/lib/library/catalog/params';
import {quickSearchOptions} from '@/lib/library/catalog/quick-search';
import {QUICK_SEARCH_MIN_LENGTH} from '@/lib/library/catalog/quick-search-schema';
import {openings} from './hero.data';
import s from './quick-book-search.module.css';

const placeholder = 'Search by title or author';
const featured = openings.map(({slug, title, author, cover}) => ({slug, title, author, cover_url: cover}));

function SearchResults({close}: {close: () => void}) {
  const results = useRef<HTMLUListElement>(null);
  const allResults = useRef<HTMLAnchorElement>(null);
  const [value, setValue] = useState('');
  const query = searchQuerySchema.parse(value);
  const [settled, setSettled] = useState('');
  useEffect(() => {
    const timer = window.setTimeout(() => setSettled(query), 180);
    return () => window.clearTimeout(timer);
  }, [query]);

  const longEnough = query.length >= QUICK_SEARCH_MIN_LENGTH;
  const ready = longEnough && query === settled;
  const search = useQuery({
    ...quickSearchOptions(ready ? query : ''),
    placeholderData: keepPreviousData,
  });
  const pending = longEnough && (!ready || search.isLoading || search.isPlaceholderData);
  const books = !longEnough ? featured : search.data ?? (pending ? featured : []);
  const library = libraryHref({q: query, page: 1, category: ALL_CATEGORIES});
  const status = !query ? 'Featured books' : !longEnough ? 'Featured books · Keep typing to search' : pending ? 'Searching…' : search.isError
    ? 'Quick search is unavailable. Try the full library.'
    : books.length ? 'Matching books' : 'No matches. Try another title or author.';

  function navigate(event: KeyboardEvent<HTMLFormElement>) {
    if (event.nativeEvent.isComposing) return;
    const form = event.currentTarget;
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    const targets = Array.from(form.querySelectorAll<HTMLElement>('input, a[href]:not([inert] *)'));
    const index = targets.indexOf(event.target as HTMLElement);
    if (index < 0) return;
    event.preventDefault();
    targets[(index + (event.key === 'ArrowDown' ? 1 : -1) + targets.length) % targets.length].focus();
  }

  return (
    <form role="search" aria-label="Book catalog" action="/library" onKeyDown={navigate} className={s.form}
      onSubmit={event => {
        event.preventDefault();
        allResults.current?.click();
      }}
    >
      <div className={s.field}>
        <HugeiconsIcon icon={Search} size={21} aria-hidden="true" className={pending ? s.searching : undefined} />
        <input
          type="search"
          name="q"
          enterKeyHint="search"
          aria-label={placeholder}
          aria-describedby="quick-search-help"
          placeholder={placeholder}
          autoComplete="off"
          maxLength={MAX_SEARCH_LENGTH}
          value={value}
          onChange={event => {
            results.current?.scrollTo({top: 0});
            setValue(event.target.value);
          }}
        />
        <Dialog.Close aria-label="Close search" className={s.close}>
          <kbd aria-hidden="true">Esc</kbd>
          <HugeiconsIcon icon={X} size={18} aria-hidden="true" />
        </Dialog.Close>
      </div>
      <span id="quick-search-help" className="sr-only">Use the arrow keys to browse books. Enter searches the full library or opens the focused link.</span>
      <div className={s.results}>
        {!pending && !books.length && <Pip size={72} />}
        <p role="status" className={!books.length ? s.empty : undefined}>{status}</p>
        <ul ref={results} inert={pending} aria-busy={pending}>
          {books.map(book => (
            <li key={book.slug}>
              <Link href={'/book/' + encodeURIComponent(book.slug)} prefetch={false} onNavigate={close}>
                <BookCover src={book.cover_url} alt="" width={36} height={50} sizes="36px" />
                <span><strong>{book.title}</strong><small>{book.author}</small></span>
                <span className={s.openHint} aria-hidden="true">↵</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className={s.footer}>
        <span className={s.keys} aria-hidden="true"><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
        <Link ref={allResults} href={library} onNavigate={close} className={s.more}>
          {query ? 'See all results' : 'Browse the full library'} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </form>
  );
}

export function QuickBookSearch({triggerButton}: {triggerButton?: ReactElement}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const expand = useCallback((panel: HTMLDivElement | null) => {
    if (!panel || !trigger.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const from = trigger.current.getBoundingClientRect();
    const to = panel.getBoundingClientRect();
    const offset = from.left - to.left + (from.width - to.width) / 2;
    const animation = panel.animate([
      {
        transform: `translate(calc(-50% + ${offset}px), ${from.top - to.top}px) scaleX(${from.width / to.width})`,
        clipPath: `inset(0 0 calc(100% - ${from.height}px) round 18px)`,
      },
      {transform: 'translate(-50%, 0) scaleX(1)', clipPath: 'inset(0 0 0 round 18px)'},
    ], {duration: 460, easing: 'cubic-bezier(.32,.08,.18,1)'});

    // Hold the field shape through the first paint, including slow portal mounts.
    animation.pause();
    animation.currentTime = 0;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => animation.play());
    });
    // A reattached ref must measure the resting panel, never an in-flight transform.
    return () => {
      cancelAnimationFrame(frame);
      animation.cancel();
    };
  }, []);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      {triggerButton ? (
        <Dialog.Trigger render={triggerButton} />
      ) : (
        <Dialog.Trigger ref={trigger} className={s.trigger}>
          <HugeiconsIcon icon={Search} size={21} aria-hidden="true" />
          {placeholder}
        </Dialog.Trigger>
      )}
      <Dialog.Portal>
        <Dialog.Backdrop className={s.backdrop} />
        <Dialog.Popup ref={triggerButton ? undefined : expand} className={s.panel} data-compact-trigger={triggerButton ? '' : undefined} initialFocus>
          <Dialog.Title className="sr-only">Find a book</Dialog.Title>
          <SearchResults close={() => setOpen(false)} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
