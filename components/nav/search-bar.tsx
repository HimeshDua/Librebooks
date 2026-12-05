'use client';

import {useEffect, useId, useRef, useState} from 'react';
import {Input} from '@/components/ui/input';
import {Button} from '@/components/ui/button';
import {cn} from '@/lib/utils';
import {HugeiconsIcon} from '@hugeicons/react';
import {Search, X} from '@hugeicons/core-free-icons';
import {useSearchQuery} from '@/hooks/search-query';
import {MAX_SEARCH_LENGTH} from '@/lib/library/catalog/params';

export default function SearchBar() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const formId = useId();
  const inputId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const search = useSearchQuery();

  useEffect(() => {
    if (isExpanded) inputRef.current?.focus();
  }, [isExpanded]);

  useEffect(() => {
    if (!isExpanded || searchQuery.trim()) return;

    const handleClickOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        setIsExpanded(false);
      }
    };

    document.addEventListener('pointerdown', handleClickOutside);
    return () => document.removeEventListener('pointerdown', handleClickOutside);
  }, [isExpanded, searchQuery]);

  const closeSearch = () => {
    setIsExpanded(false);
    toggleRef.current?.focus();
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!searchQuery.trim()) return;
    search(searchQuery);
    closeSearch();
  };

  return (
    <div
      ref={containerRef}
      className="flex items-center"
      onKeyDown={event => {
        if (event.key === 'Escape' && isExpanded) {
          event.preventDefault();
          closeSearch();
        }
      }}
    >
      <Button
        ref={toggleRef}
        type="button"
        variant="ghost"
        size="icon-lg"
        aria-label={isExpanded ? 'Close book search' : 'Open book search'}
        aria-expanded={isExpanded}
        aria-controls={formId}
        onClick={() => {
          if (isExpanded) closeSearch();
          else setIsExpanded(true);
        }}
      >
        <HugeiconsIcon icon={isExpanded ? X : Search} className="size-4" aria-hidden="true" />
      </Button>

      <form
        id={formId}
        role="search"
        aria-label="Site search"
        onSubmit={handleSubmit}
        className={cn(
          'absolute inset-x-0 top-full items-center gap-2 border-b border-border bg-background px-4 py-2',
          'lg:static lg:ms-2 lg:border-0 lg:bg-transparent lg:p-0',
          isExpanded ? 'flex' : 'hidden'
        )}
      >
        <div className="relative min-w-0 flex-1">
          <label htmlFor={inputId} className="sr-only">Search books by title or author</label>
          <Input
            id={inputId}
            ref={inputRef}
            name="q"
            placeholder="Search books…"
            maxLength={MAX_SEARCH_LENGTH}
            value={searchQuery}
            onChange={event => setSearchQuery(event.target.value)}
            className="h-9 pr-10 lg:w-44 xl:w-56"
          />
          {searchQuery && (
            <Button
              type="button"
              variant="ghost"
              size="icon-lg"
              className="absolute right-0 top-0"
              aria-label="Clear search"
              onClick={() => {
                setSearchQuery('');
                inputRef.current?.focus();
              }}
            >
              <HugeiconsIcon icon={X} className="size-4" aria-hidden="true" />
            </Button>
          )}
        </div>

        <Button type="submit" variant="ghost" size="lg" disabled={!searchQuery.trim()}>
          Search
        </Button>
      </form>
    </div>
  );
}
