const namespace = 'http://www.sitemaps.org/schemas/sitemap/0.9';

export function parseShard(file: string) {
  const match = /^(0|[1-9]\d*)\.xml$/.exec(file);
  if (!match) return null;
  const id = Number(match[1]);
  return Number.isSafeInteger(id) ? id : null;
}

export function sitemapResponse(kind: 'index' | 'pages', urls: string[]) {
  const [root, item] = kind === 'index' ? ['sitemapindex', 'sitemap'] : ['urlset', 'url'];
  const entries = urls.map(url => {
    const loc = url.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;').replaceAll("'", '&apos;');
    return `<${item}><loc>${loc}</loc></${item}>`;
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<${root} xmlns="${namespace}">\n${entries.join('\n')}\n</${root}>`,
    {headers: {'Content-Type': 'application/xml; charset=utf-8'}}
  );
}
