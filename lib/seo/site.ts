export const siteName = 'Readhanded';
export const siteDescription =
  'Discover free public-domain books and read classic literature online without an account.';

const productionOrigin = 'https://librebooks.vercel.app';

function getSiteOrigin() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configuredUrl) return productionOrigin;

  try {
    const url = new URL(configuredUrl);
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.origin;
  } catch {
    return productionOrigin;
  }

  return productionOrigin;
}

export const siteOrigin = getSiteOrigin();

export function siteUrl(path: string) {
  return new URL(path, siteOrigin).href;
}
