import Header from '@/components/nav/header';
import Footer from '@/components/nav/footer';
import {ThemeProvider} from 'next-themes';
import NextTopLoader from 'nextjs-toploader';
import {Toaster} from 'sonner';
import {cn} from '@/lib/utils';

export default function SiteLayout({children}: {children: React.ReactNode}) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:z-60 focus:top-2 focus:left-2 focus:rounded-lg focus:bg-background focus:px-4 focus:py-2 focus:text-foreground focus:outline-2 focus:outline-ring"
      >
        Skip to content
      </a>
      <NextTopLoader showSpinner={false} />
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className={cn(
          'relative flex scroll-mt-20 flex-col gap-y-3 px-4 md:px-0',
          'reader max-w-screen min-h-[94vh] container mx-auto'
        )}
      >
        {children}
      </main>

      <Toaster theme="system" mobileOffset={60} />
      <Footer />
    </ThemeProvider>
  );
}
