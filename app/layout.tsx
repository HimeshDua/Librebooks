import type {Metadata, Viewport} from 'next';
import {OfflineRegistration} from '@/components/providers/offline-registration';
import {QueryProvider} from '@/components/providers/query-provider';
import {Inter} from 'next/font/google';
import {siteDescription, siteName, siteOrigin} from '@/lib/seo/site';
import './globals.css';

const inter = Inter({subsets: ['latin'], variable: '--font-sans'});

export const viewport: Viewport = {
  themeColor: '#ae0c53',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  verification: {google: 'ZqN_pVPqcbynnIC9mI9y7Zk3IDzxfkwuP9hapELyTuU'},
  title: {default: siteName, template: `%s | ${siteName}`},
  description: siteDescription,
  applicationName: siteName,
  authors: [{name: 'Himesh Dua'}],
  creator: 'Himesh Dua',
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
  },
  appleWebApp: {
    capable: true,
    title: siteName,
    statusBarStyle: 'black-translucent',
  },
  manifest: '/manifest.webmanifest',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="antialiased">
        <OfflineRegistration />
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
