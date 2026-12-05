import type {MetadataRoute} from 'next';
import {siteDescription, siteName} from '../lib/seo/site.ts';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: siteName,
    short_name: siteName,
    description: siteDescription,
    start_url: '/',
    scope: '/',
    lang: 'en',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#ae0c53',
    icons: [
      {src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any'},
      {src: '/icon-192x192.png', sizes: '192x192', type: 'image/png', purpose: 'any'},
      {src: '/icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any'},
      {src: '/android/android-launchericon-192-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable'},
      {src: '/android/android-launchericon-512-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable'},
    ],
  };
}
