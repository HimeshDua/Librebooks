'use client';

import {ThemeProvider} from 'next-themes';
import {ReloadButton, StatusLink, StatusPage} from '@/components/status-page';
import './globals.css';

export default function GlobalError() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><title>Page unavailable | Readhanded</title></head>
      <body className="font-sans">
        <ThemeProvider attribute="class" defaultTheme="dark">
          <main>
            <StatusPage
              fullScreen
              label="Readhanded"
              title="We couldn’t open Readhanded"
              description="Reload this page to try again, or start from the home page."
            >
              <ReloadButton />
              <StatusLink href="/" secondary reload>Back home</StatusLink>
            </StatusPage>
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
