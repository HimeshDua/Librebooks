import type {Metadata} from 'next';
import {siteName, siteUrl} from './site';

export const socialImage = {
  url: siteUrl('/social-card.png'),
  width: 1200,
  height: 630,
  alt: `${siteName} — Free public-domain books`,
};

export function publicPageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  const url = siteUrl(path);
  const socialTitle = `${title} | ${siteName}`;

  return {
    title,
    description,
    alternates: {canonical: url},
    openGraph: {
      type: 'website',
      siteName,
      locale: 'en_US',
      url,
      title: socialTitle,
      description,
      images: [socialImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [socialImage],
    },
  };
}
