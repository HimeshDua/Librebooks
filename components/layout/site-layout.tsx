import Header from '@/components/nav/header';
import Footer from '@/components/nav/footer';
import {ThemeProvider} from 'next-themes';
import NextTopLoader from 'nextjs-toploader';
import {Toaster} from 'sonner';
import {cn} from '@/lib/utils';

export default function SiteLayout({children}: {children: React.ReactNode}) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <NextTopLoader showSpinner={false} />
      <Header />
      <main
        className={cn(
          'relative flex flex-col gap-y-3 px-4 md:px-0',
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
