'use client';

import {ThemeProvider} from 'next-themes';
import {StatusLink, StatusPage} from '@/components/status-page';
import {Button} from '@/components/ui/button';

export default function PageError({reset}: {reset: () => void}) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <main>
        <StatusPage
          fullScreen
          label="Readhanded"
          title="This page couldn’t open"
          description="Try loading the page again. If the problem continues, return to the library."
        >
          <Button className="h-11 px-5" onClick={reset}>Try again</Button>
          <StatusLink href="/library" secondary>Browse the library</StatusLink>
        </StatusPage>
      </main>
    </ThemeProvider>
  );
}
