'use client';

import {Input} from '../ui/input';
import {Button} from '../ui/button';
import {useId, useRef, useState} from 'react';
import {HugeiconsIcon} from '@hugeicons/react';
import {Search, X} from '@hugeicons/core-free-icons';
import {useSearchQuery} from '@/hooks/search-query';
import {MAX_SEARCH_LENGTH} from '@/lib/library/catalog/params';

export function SearchForm({initialQuery = ''}: {initialQuery?: string}) {
  const search = useSearchQuery();
  const [value, setValue] = useState(initialQuery);
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    search(value);
  };

  return (
    <form
      role="search"
      aria-label="Library catalog"
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-2xl items-center gap-2"
    >
      <div className="relative min-w-0 flex-1">
        <label htmlFor={inputId} className="sr-only">Search books by title or author</label>
        <HugeiconsIcon
          icon={Search}
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          id={inputId}
          ref={inputRef}
          name="q"
          placeholder="Search books by title or author..."
          className="pl-10 pr-10 rounded-full"
          maxLength={MAX_SEARCH_LENGTH}
          value={value}
          onChange={e => setValue(e.target.value)}
        />
        {value && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Clear search"
            onClick={() => {
              setValue('');
              inputRef.current?.focus();
            }}
            className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full"
          >
            <HugeiconsIcon icon={X} className="size-4" aria-hidden="true" />
          </Button>
        )}
      </div>

      <Button type="submit" className="rounded-full px-6">
        Search
      </Button>
    </form>
  );
}
