import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';

export const dynamic = 'force-static';

const mascot = readFileSync(join(process.cwd(), 'public', 'pip', 'mascot.svg')).toString('base64');

const script = `
  try {
    const theme = localStorage.getItem('theme') ?? 'dark';
    if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
  } catch {
    // The stylesheet follows the system theme if local storage is unavailable.
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('try-again').addEventListener('click', event => {
      event.preventDefault();
      if (location.pathname === '/offline' && navigator.onLine) {
        location.assign('/');
      } else {
        location.reload();
      }
    });

    document.getElementById('go-back').addEventListener('click', event => {
      const previous = document.referrer ? new URL(document.referrer) : null;
      if (previous?.origin === location.origin && previous.href !== location.href && history.length > 1) {
        event.preventDefault();
        history.back();
      }
    });
  });
`;

const scriptHash = createHash('sha256').update(script).digest('base64');

const darkPalette = `
  color-scheme: dark;
  --background: #131115;
  --foreground: #faf7f8;
  --muted: #bdb5c0;
  --edge: #675861;
  --accent: #ff83b4;
  --action: #b41459;
  --action-text: #fff;
  --glow: #ad1d5952;
`;

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Offline | Readhanded</title>
  <script>${script}</script>
  <style>
    :root {
      color-scheme: light;
      --background: #fff;
      --foreground: #19151a;
      --muted: #645960;
      --edge: #b4a3ad;
      --accent: #ae0c53;
      --action: #ae0c53;
      --action-text: #fff;
      --glow: #ffc5dc9c;
    }
    :root[data-theme="dark"] {${darkPalette}}
    @media (prefers-color-scheme: dark) {
      :root:not([data-theme="light"]) {${darkPalette}}
    }
    *, *::before, *::after { box-sizing: border-box; }
    body {
      display: grid;
      place-items: center;
      min-height: 100vh;
      min-height: 100dvh;
      margin: 0;
      padding: 24px;
      background: var(--background);
      color: var(--foreground);
      font: 1rem/1.5 system-ui, sans-serif;
      text-align: center;
    }
    main { width: min(100%, 28rem); }
    .pip {
      position: relative;
      display: grid;
      place-items: center;
      width: min(100%, 18rem);
      height: 11rem;
      margin-inline: auto;
      background: radial-gradient(ellipse at center, var(--glow), transparent 69%);
    }
    .pip img { width: 9rem; height: 9rem; }
    .pip::before, .pip::after {
      content: '';
      position: absolute;
      width: 16px;
      aspect-ratio: 1;
      top: 42%;
      left: 15%;
      background: var(--accent);
      opacity: .65;
      clip-path: polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%);
    }
    .pip::after { left: 81%; top: 22%; width: 11px; }
    .eyebrow {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: .75rem;
      margin: 12px 0 6px;
      color: var(--accent);
      font-size: .75rem;
      font-weight: 650;
      letter-spacing: .12em;
      text-transform: uppercase;
    }
    .eyebrow::before, .eyebrow::after {
      content: '';
      width: 2rem;
      height: 1px;
      background: currentColor;
      opacity: .35;
    }
    h1 {
      margin: 0;
      font-size: 2.25rem;
      font-weight: 780;
      line-height: 1.08;
      letter-spacing: -.045em;
      text-wrap: balance;
    }
    .message { margin: 12px 0 0; color: var(--muted); }
    .actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
      margin-top: 24px;
    }
    .action {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 44px;
      padding: 0 19px;
      border: 1px solid var(--edge);
      border-radius: 999px;
      color: var(--foreground);
      font-size: .875rem;
      font-weight: 650;
      text-decoration: none;
    }
    .action.primary {
      border-color: var(--action);
      background: var(--action);
      color: var(--action-text);
    }
    .action:hover { box-shadow: inset 0 0 0 1px currentColor; }
    .action:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
  </style>
</head>
<body>
  <main>
    <div class="pip">
      <img src="data:image/svg+xml;base64,${mascot}" width="144" height="144" alt="">
    </div>
    <p class="eyebrow">Readhanded</p>
    <h1>You’re offline</h1>
    <p class="message">Check your connection and try again.</p>
    <div class="actions">
      <a class="action primary" id="try-again" href="">Try again</a>
      <a class="action" id="go-back" href="/">Go back</a>
    </div>
  </main>
</body>
</html>`;

export function GET() {
  return new Response(html, {
    headers: {
      'Cache-Control': 'no-cache',
      'Content-Security-Policy':
        `default-src 'none'; script-src 'sha256-${scriptHash}'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; frame-ancestors 'none'`,
      'Content-Type': 'text/html; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      'X-Readhanded-Offline': '1',
      'X-Robots-Tag': 'noindex',
    },
  });
}
