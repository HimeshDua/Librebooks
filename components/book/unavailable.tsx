import Link from 'next/link';
import {Pip} from '@/components/pip';
import {Button} from '@/components/ui/button';

export default function BookUnavailable() {
  return (
    <section className="mx-auto flex min-h-[80svh] max-w-md flex-col items-center justify-center gap-4 px-6 text-center">
      <Pip size={144} />
      <h1 className="text-2xl font-bold">Book unavailable</h1>
      <p className="text-muted-foreground">We couldn’t find this book. Try searching by title or author.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button nativeButton={false} render={<Link href="/library">Explore the library</Link>} />
        <Button nativeButton={false} variant="outline" render={<Link href="/">Return home</Link>} />
      </div>
    </section>
  );
}
