import {ThemeProvider} from 'next-themes';
import Link from 'next/link';
import {Pip} from '@/components/pip';
import {Button} from '@/components/ui/button';

export default function NotFound() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <main className="flex min-h-svh flex-col items-center justify-center gap-4 px-6 text-center">
        <Pip size={160} />
        <h1 className="text-3xl font-bold">Page not found</h1>
        <p className="text-muted-foreground">This page may have moved, or the link may be incorrect.</p>
        <Button nativeButton={false} render={<Link href="/">Back to Readhanded</Link>} />
      </main>
    </ThemeProvider>
  );
}
