'use client';

import {Button} from '@/components/ui/button';

export default function BookError({reset}: {reset: () => void}) {
  return (
    <section className="mx-auto space-y-4 py-12 text-center">
      <h1 className="text-xl font-semibold">Couldn’t load this book</h1>
      <Button onClick={reset}>Try again</Button>
    </section>
  );
}
