import {ThemeProvider} from 'next-themes';
import {StatusLink, StatusPage} from '@/components/status-page';

export default function NotFound() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <main>
        <StatusPage
          fullScreen
          label="404 · Readhanded"
          title="Page not found"
          description="This link may be out of date. Search the library for a book or head back home."
        >
          <StatusLink href="/library">Browse the library</StatusLink>
          <StatusLink href="/" secondary>Back home</StatusLink>
        </StatusPage>
      </main>
    </ThemeProvider>
  );
}
