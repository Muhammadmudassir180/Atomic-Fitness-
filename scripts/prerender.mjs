// Writes a static HTML file per route into dist/, plus 404.html and sitemap.xml. Runs after both Vite builds.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { render, PAGES, PLAY_URL, SITE_URL } from '../dist-server/entry-server.js'

const template = readFileSync('dist/index.html', 'utf8')
const MARK = /<!--page-head[^>]*-->[\s\S]*?<!--\/page-head-->/
if (!MARK.test(template) || !template.includes('<div id="root"></div>')) throw new Error('dist/index.html is missing the prerender markers')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const urlOf = (route) => (route === '/' ? `${SITE_URL}/` : SITE_URL + route)

const appLd = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'Atomic Fitness',
  description: PAGES['/'].description,
  url: urlOf('/'),
  image: `${SITE_URL}/og-image.png`,
  operatingSystem: 'Android',
  applicationCategory: 'HealthApplication',
  installUrl: PLAY_URL,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

function page(route, head, file = route === '/' ? 'dist/index.html' : `dist${route}/index.html`) {
  const html = template.replace(MARK, head).replace('<div id="root"></div>', `<div id="root">${render(route)}</div>`)
  mkdirSync(file.slice(0, file.lastIndexOf('/')), { recursive: true })
  writeFileSync(file, html)
}

for (const [route, { title, description }] of Object.entries(PAGES)) {
  const url = urlOf(route)
  let head = `<title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />`
  if (route === '/') head += `\n    <script type="application/ld+json">${JSON.stringify(appLd).replace(/</g, '\\u003c')}</script>`
  page(route, head)
}

// Vercel serves 404.html with a real 404 status for any path without a file.
page('/404', `<title>Page not found · Atomic Fitness</title>
    <meta name="robots" content="noindex" />`, 'dist/404.html')

const routes = [...Object.keys(PAGES), '/privacy', '/delete-account']
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${urlOf(r)}</loc></url>`).join('\n')}
</urlset>
`,
)
console.log(`prerendered ${Object.keys(PAGES).length} pages, 404.html and sitemap.xml (${routes.length} URLs)`)
