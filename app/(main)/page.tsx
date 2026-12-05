import CatalogHome from '@/components/essentials/hero';
import {JsonLd} from '@/lib/seo/json-ld';
import {publicPageMetadata} from '@/lib/seo/metadata';
import {siteDescription, siteName, siteUrl} from '@/lib/seo/site';

export const metadata = publicPageMetadata({
  path: '/',
  title: 'Read Free Public-Domain Books Online',
  description: siteDescription,
});

const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: siteName,
  url: siteUrl('/'),
  description: siteDescription,
  inLanguage: 'en',
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={website} />
      <CatalogHome />
    </>
  );
}
