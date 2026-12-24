// Vite çıktısındaki boş sayfayı gerçek HTML ile doldurur; botlar JavaScript çalıştırmadan okuyabilir.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { en, render, schemaFor } from '../node_modules/.takosware-ssr/entry-server.js';

const template = readFileSync('dist/index.html', 'utf8');
const emptyRoot = '<div id="root"></div>';
if (!template.includes(emptyRoot)) throw new Error('dist/index.html içinde boş kök bulunamadı');

const schema = (lang) => `<script type="application/ld+json">${JSON.stringify(schemaFor(lang)).replaceAll('<', '\\u003c')}</script>\n  </head>`;
// email_off: Cloudflare e-posta adresini HTML içinde değiştirirse React hidrasyonu hata verir.
const root = (lang) => `<!--email_off--><div id="root">${render(lang)}</div><!--/email_off-->`;
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;');

writeFileSync('dist/index.html', template
  .replace('</head>', () => schema('tr'))
  .replace(emptyRoot, () => root('tr')));

const stylesheet = template.match(/<link rel="stylesheet"[^>]*>/)[0];
const appScript = template.match(/<script type="module"[^>]*><\/script>/)[0];
const alternates = template.match(/<link rel="alternate"[^>]*>/g).join('\n    ');
mkdirSync('dist/en', { recursive: true });
writeFileSync('dist/en/index.html', `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <script src="/language.js"></script>
    <script src="/sayac.js" defer></script>
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#0d1d2e" />
    <link rel="icon" type="image/png" href="/assets/takosware-mark-black.png" />
    <title>${escape(en.title)}</title>
    <meta name="description" content="${escape(en.description)}" />
    <link rel="canonical" href="https://takosware.com/en/" />
    ${alternates}
    <meta property="og:title" content="${escape(en.title)}" />
    <meta property="og:description" content="${escape(en.description)}" />
    <meta property="og:type" content="profile" />
    <meta property="og:url" content="https://takosware.com/en/" />
    <meta property="og:image" content="https://takosware.com/assets/tarik-cetinturk.jpg" />
    ${appScript}
    ${stylesheet}
    ${schema('en')}
  <body>${root('en')}</body>
</html>
`);
console.log('Ön üretim tamam: /, /en/');
