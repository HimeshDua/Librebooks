'use client';

import {categoryQueryOptions} from '@/lib/library/categories/query';
import {ALL_CATEGORIES, libraryHref} from '@/lib/library/catalog/params';
import {useQuery} from '@tanstack/react-query';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import {useRouter} from 'next/navigation';
import {HugeiconsIcon} from '@hugeicons/react';
import {Filter} from '@hugeicons/core-free-icons';

type SelectBookCategoryProps = {
  category?: string;
  query?: string;
  className?: string;
};

function SelectBookCategory({
  category = ALL_CATEGORIES,
  query = '',
  className,
}: SelectBookCategoryProps) {
  const router = useRouter();
  const {data, isError, isPending, refetch} = useQuery(categoryQueryOptions);
  const categories = new Set([ALL_CATEGORIES, ...(data ?? []), category]);

  const handleSelect = (value: string | null) => {
    if (!value) return;
    router.push(libraryHref({page: 1, q: query, category: value}));
  };

  return (
    <div className={className}>
      <Select
        value={category === ALL_CATEGORIES ? null : category}
        onValueChange={handleSelect}
        onOpenChange={open => {
          if (open && isError) void refetch();
        }}
      >
        <SelectTrigger
          aria-label="Filter by category"
          className="w-full sm:w-70 backdrop-blur-md bg-white/10"
        >
          <SelectValue
            placeholder={
              <span className="flex shadow-sm gap-2 items-center">
                <HugeiconsIcon icon={Filter} className="size-4" />
                <p>Filter by category</p>
              </span>
            }
          >
            {category === ALL_CATEGORIES ? undefined : category}
          </SelectValue>
        </SelectTrigger>

        <SelectContent className="scroll-smooth max-h-[36vh] sm:max-h-[46vh] backdrop-blur-xl bg-background/60 rounded-xl shadow-lg">
          <SelectGroup>
            <SelectLabel className="mb-2 text-xs uppercase text-muted-foreground">
              Select a category
            </SelectLabel>

            {[...categories].map(category => (
              <SelectItem
                value={category}
                key={category}
                className=" transition-colors cursor-pointer"
              >
                {category}
              </SelectItem>
            ))}
          </SelectGroup>
          {isPending && (
            <p role="status" className="px-2 py-1 text-xs">Loading categories…</p>
          )}
          {isError && (
            <p role="status" className="px-2 py-1 text-xs text-destructive">
              Could not load categories.
            </p>
          )}
        </SelectContent>
      </Select>
    </div>
  );
}

export default SelectBookCategory;
