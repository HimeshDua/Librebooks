import type {Metadata} from 'next';
import {ThemeProvider} from 'next-themes';

export const metadata: Metadata = {
  title: 'Account',
  robots: {index: false, follow: false},
};

export default function AccountLayout({children}: {children: React.ReactNode}) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <main id="main-content">{children}</main>
    </ThemeProvider>
  );
}
