import '../readermode.css';
import {ThemeProvider} from 'next-themes';
import NextTopLoader from 'nextjs-toploader';
import {Toaster} from 'sonner';
import type {Metadata} from 'next';

export const metadata: Metadata = {
  title: 'Reader',
  robots: {index: false, follow: false},
};

export default function Layout({children}: {children: React.ReactNode}) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <NextTopLoader showSpinner={false} />
      <div className="container max-w-screen mx-auto w-full">
        {children}
        <Toaster theme="system" mobileOffset={60} />
      </div>
    </ThemeProvider>
  );
}
