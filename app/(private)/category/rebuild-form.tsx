'use client';

import {Button} from '@/components/ui/button';
import {CATEGORY_QUERY_KEY} from '@/lib/library/categories/schema';
import {useMutation, useQueryClient} from '@tanstack/react-query';
import {rebuildCategories} from './rebuild';

export function RebuildCategories() {
  const queryClient = useQueryClient();
  const {data: categories, error, isPending, mutate} = useMutation({
    mutationFn: async () => {
      const result = await rebuildCategories();
      if (result.status === 'error') throw new Error(result.message);
      return result.categories;
    },
    onSuccess: async categories => {
      queryClient.setQueryData(CATEGORY_QUERY_KEY, categories);
      await queryClient.invalidateQueries({queryKey: CATEGORY_QUERY_KEY});
    },
  });

  return (
    <>
      <Button
        disabled={isPending}
        variant="destructive"
        className="w-full max-w-md mx-auto"
        onClick={() => mutate()}
      >
        {isPending ? 'Processing…' : 'Import'}
      </Button>
      {error && <p role="alert" className="text-sm text-destructive">{error.message}</p>}
      {categories && (
        <>
          <p role="status" className="text-sm">Updated {categories.length} categories.</p>
          <div className="max-w-3xl mx-auto text-left text-sm mt-6 grid grid-cols-2 md:grid-cols-3 gap-2">
            {categories.map(category => (
              <div key={category} className="px-2 py-1 rounded bg-muted text-muted-foreground">
                {category}
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}
