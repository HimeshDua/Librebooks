import {cn} from '@/lib/utils';
import {ThemeProvider} from 'next-themes';

export const metadata = {robots: {index: false, follow: false}};

export default function Layout({children}: {children: React.ReactNode}) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <main
        className={cn(
          'relative flex flex-col gap-y-3 px-4 md:px-0',
          'reader max-w-screen min-h-[94vh] container mx-auto'
        )}
      >
        {children}
      </main>
    </ThemeProvider>
  );
}
