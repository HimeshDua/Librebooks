'use client';

import {Input} from '../ui/input';
import {Button} from '../ui/button';
import {useState} from 'react';
import {HugeiconsIcon} from '@hugeicons/react';
import {Search, X} from '@hugeicons/core-free-icons';
import {useSearchQuery} from '@/hooks/search-query';
import {MAX_SEARCH_LENGTH} from '@/lib/library/catalog/params';

export function SearchForm({initialQuery = ''}: {initialQuery?: string}) {
  const search = useSearchQuery();
  const [value, setValue] = useState(initialQuery);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    search(value);
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 w-full max-w-2xl mx-auto">
      <div className="relative flex-1">
        <HugeiconsIcon
          icon={Search}
          className="size-4 absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
        />
        <Input
          placeholder="Search books by title or author..."
          className="pl-10 pr-10 rounded-full"
          aria-label="Search books by title or author"
          maxLength={MAX_SEARCH_LENGTH}
          value={value}
          onChange={e => setValue(e.target.value)}
        />
        {value && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setValue('')}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            <HugeiconsIcon icon={X} className="size-4 w-4 h-4 text-muted-foreground" />
          </button>
        )}
      </div>

      <Button type="submit" className="rounded-full px-6">
        Search
      </Button>
    </form>
  );
}
