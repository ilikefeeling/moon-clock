import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const publicDir = path.resolve('public');
const indexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexPath)) {
  console.error('dist/index.html not found');
  process.exit(1);
}

const seoHead = `    <meta name="description" content="Moon Clock displays real-time lunar phases, moonrise and moonset schedules, and an ambient lunar timepiece directly in your browser." />
    <link rel="canonical" href="https://www.kbsmoon.com/" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Moon Clock" />
    <meta property="og:description" content="Moon Clock displays real-time lunar phases, moonrise and moonset schedules, and an ambient lunar timepiece directly in your browser." />
    <meta property="og:url" content="https://www.kbsmoon.com/" />
    <meta property="og:image" content="https://www.kbsmoon.com/og-image.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Moon Clock" />
    <meta name="twitter:description" content="Moon Clock displays real-time lunar phases, moonrise and moonset schedules, and an ambient lunar timepiece directly in your browser." />
    <meta name="twitter:image" content="https://www.kbsmoon.com/og-image.png" />
    <meta name="google-adsense-account" content="ca-pub-5225442926231030" />
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5225442926231030" crossorigin="anonymous"></script>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "Moon Clock",
      "url": "https://www.kbsmoon.com/",
      "description": "Moon Clock displays real-time lunar phases, moonrise and moonset schedules, and an ambient lunar timepiece directly in your browser.",
      "applicationCategory": "Media",
      "operatingSystem": "Web",
      "image": "https://www.kbsmoon.com/og-image.png"
    }
    </script>`;

let html = fs.readFileSync(indexPath, 'utf8');
if (!html.includes('rel="canonical"')) {
  html = html.replace('<title>Moon Clock</title>', `<title>Moon Clock</title>\n${seoHead}`);
}
if (html.includes('<div id="root"></div>')) {
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root"><main class="ssr-fallback"><h1>Moon Clock</h1><p>Moon Clock displays real-time lunar phases, moonrise and moonset schedules, and an ambient lunar timepiece directly in your browser.</p></main></div>`
  );
}
fs.writeFileSync(indexPath, html, 'utf8');

if (fs.existsSync(publicDir)) {
  for (const name of fs.readdirSync(publicDir)) {
    const src = path.join(publicDir, name);
    const dst = path.join(distDir, name);
    if (fs.statSync(src).isFile()) {
      fs.copyFileSync(src, dst);
    }
  }
}

console.log('Moon Clock SEO injected into dist/index.html and public/* copied to dist/');
