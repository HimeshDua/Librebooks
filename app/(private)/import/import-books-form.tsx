'use client';

import {Button} from '@/components/ui/button';
import {importResultSchema} from '@/lib/library/catalog/import-schemas';
import {useMutation} from '@tanstack/react-query';
import {useEffect, useRef, useState} from 'react';
import {z} from 'zod';

const importErrorSchema = z.object({error: z.string()});

async function importPage(page: number, signal: AbortSignal) {
  const response = await fetch('/api/import', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({page}),
    signal,
  });
  const body: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const parsed = importErrorSchema.safeParse(body);
    throw new Error(parsed.data?.error ?? `Import failed (${response.status}).`);
  }

  const parsed = importResultSchema.safeParse(body);
  if (!parsed.success || (parsed.data.nextPage !== null && parsed.data.nextPage !== page + 1)) {
    throw new Error('The import response could not be read.');
  }

  return parsed.data;
}

type ImportProgress = z.infer<typeof importResultSchema>;

export default function ImportBooksForm({startPage}: {startPage: number}) {
  const [progress, setProgress] = useState<ImportProgress>({
    nextPage: startPage,
    importedBooksCount: 0,
    skippedBooksCount: 0,
  });
  const activeImport = useRef<AbortController>(null);

  useEffect(() => () => activeImport.current?.abort(), []);

  const {data, error, isPending, mutate} = useMutation({
    mutationFn: async ({start, signal}: {start: ImportProgress; signal: AbortSignal}) => {
      let current = start;

      while (current.nextPage !== null) {
        const result = await importPage(current.nextPage, signal);
        signal.throwIfAborted();
        current = {
          nextPage: result.nextPage,
          importedBooksCount: current.importedBooksCount + result.importedBooksCount,
          skippedBooksCount: current.skippedBooksCount + result.skippedBooksCount,
        };
        setProgress(current);

        const url = new URL(window.location.href);
        if (current.nextPage === null) {
          url.searchParams.delete('page');
        } else {
          url.searchParams.set('page', String(current.nextPage));
        }
        window.history.replaceState(null, '', url);
      }

      return current;
    },
    onSettled: () => {
      activeImport.current = null;
    },
    retry: false,
    networkMode: 'always',
  });

  function startImport() {
    if (activeImport.current) return;

    const controller = new AbortController();
    activeImport.current = controller;

    const start = progress.nextPage === null
      ? {nextPage: 1, importedBooksCount: 0, skippedBooksCount: 0}
      : progress;
    setProgress(start);
    mutate({start, signal: controller.signal});
  }

  let buttonLabel = 'Import';
  if (isPending) buttonLabel = 'Importing…';
  else if (progress.nextPage === null) buttonLabel = 'Import again';
  else if (progress.nextPage > 1) buttonLabel = `Resume at page ${progress.nextPage}`;

  return (
    <div className="min-h-[69vh] gap-y-2 flex flex-col text-lg text-center justify-center">
      <h1 className="text-xl font-semibold">Import Books</h1>
      <Button
        disabled={isPending}
        variant="destructive"
        className="text-center w-full max-w-md mx-auto text-md"
        onClick={startImport}
      >
        {buttonLabel}
      </Button>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          Page {progress.nextPage} failed. {error.message}
        </p>
      )}
      {(isPending || data || progress.importedBooksCount + progress.skippedBooksCount > 0) && (
        <div role="status" className="space-y-1 text-sm">
          {isPending && progress.nextPage !== null && <p>Importing page {progress.nextPage}.</p>}
          {data && <p>Import complete.</p>}
          <p>{progress.importedBooksCount} books imported. {progress.skippedBooksCount} skipped.</p>
        </div>
      )}
    </div>
  );
}
