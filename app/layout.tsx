import type {Metadata, Viewport} from 'next';
import {QueryProvider} from '@/components/providers/query-provider';
import {Inter} from 'next/font/google';
import {siteDescription, siteName, siteOrigin} from '@/lib/seo/site';
import './globals.css';

const inter = Inter({subsets: ['latin'], variable: '--font-sans'});

export const viewport: Viewport = {
  themeColor: '#0f172a',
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
    startupImage: [
      {url: '/ios/16.png', media: '(max-resolution: 16x16)'},
      {url: '/ios/20.png', media: '(max-resolution: 20x20)'},
      {url: '/ios/29.png', media: '(max-resolution: 29x29)'},
      {url: '/ios/32.png', media: '(max-resolution: 32x32)'},
      {url: '/ios/40.png', media: '(max-resolution: 40x40)'},
      {url: '/ios/50.png', media: '(max-resolution: 50x50)'},
      {url: '/ios/57.png', media: '(max-resolution: 57x57)'},
      {url: '/ios/58.png', media: '(max-resolution: 58x58)'},
      {url: '/ios/60.png', media: '(max-resolution: 60x60)'},
      {url: '/ios/64.png', media: '(max-resolution: 64x64)'},
      {url: '/ios/72.png', media: '(max-resolution: 72x72)'},
      {url: '/ios/76.png', media: '(max-resolution: 76x76)'},
      {url: '/ios/80.png', media: '(max-resolution: 80x80)'},
      {url: '/ios/87.png', media: '(max-resolution: 87x87)'},
      {url: '/ios/100.png', media: '(max-resolution: 100x100)'},
      {url: '/ios/114.png', media: '(max-resolution: 114x114)'},
      {url: '/ios/120.png', media: '(max-resolution: 120x120)'},
      {url: '/ios/128.png', media: '(max-resolution: 128x128)'},
      {url: '/ios/144.png', media: '(max-resolution: 144x144)'},
      {url: '/ios/152.png', media: '(max-resolution: 152x152)'},
      {url: '/ios/167.png', media: '(max-resolution: 167x167)'},
      {url: '/ios/180.png', media: '(max-resolution: 180x180)'},
      {url: '/ios/192.png', media: '(max-resolution: 192x192)'},
      {url: '/ios/256.png', media: '(max-resolution: 256x256)'},
      {url: '/ios/512.png', media: '(max-resolution: 512x512)'},
      {url: '/ios/1024.png', media: '(max-resolution: 1024x1024)'},
    ],
  },
  manifest: '/manifest.webmanifest',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="antialiased">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
