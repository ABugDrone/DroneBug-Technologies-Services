import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

const SITE = 'https://www.dronebugtech.shop';
const content = JSON.parse(readFileSync('src/data/siteContent.json', 'utf8'));
const pages = content.pages;
const dist = 'dist';
const base = readFileSync(join(dist, 'index.html'), 'utf8');

const esc = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

function swap(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`pattern not found: ${pattern}`);
  return html.replace(pattern, () => replacement);
}

function shortLabel(route) {
  const fixed = {
    '/': 'Home',
    '/products': 'Products',
    '/solutions': 'Solutions',
    '/resources': 'Guides',
    '/partners': 'Partners',
    '/documentation': 'Documentation',
  };
  if (fixed[route]) return fixed[route];
  const page = pages.find((p) => p.route === route);
  if (!page) return route.split('/').filter(Boolean).pop() || 'Home';
  return page.h1.length > 42 ? `${page.h1.slice(0, 40).trim()}...` : page.h1;
}

function breadcrumbSchema(route) {
  const segments = route.split('/').filter(Boolean);
  const items = [{ name: 'Home', item: `${SITE}/` }];
  let path = '';
  for (const segment of segments) {
    path += `/${segment}`;
    items.push({ name: shortLabel(path), item: `${SITE}${path}` });
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  };
}

function routeSchema(page) {
  const url = `${SITE}${page.route}`;
  const org = { '@id': `${SITE}/#organization` };
  const list = [];

  if (page.schema) {
    list.push({
      '@context': 'https://schema.org',
      ...page.schema,
      url,
      name: page.schema.name || page.h1,
      description: page.schema.description || page.description,
    });
  }

  if (page.kind === 'product') {
    if (!list.length) {
      list.push({ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: page.h1, description: page.description, url });
    }
    list[0].provider = org;
    list[0].author = org;
    list[0]['@id'] = `${url}#app`;
  }

  if (page.kind === 'service') {
    if (!list.length) {
      list.push({ '@context': 'https://schema.org', '@type': 'Service', name: page.h1, description: page.description, url });
    }
    list[0].provider = org;
    list[0].areaServed = ['NG', 'Worldwide'];
  }

  if (page.kind === 'article') {
    list.unshift({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: page.h1,
      description: page.description,
      image: `${SITE}${page.image}`,
      datePublished: page.lastmod,
      dateModified: page.lastmod,
      author: { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'DroneBug Technologies & Services' },
      publisher: org,
      mainEntityOfPage: url,
      inLanguage: 'en',
    });
  }

  if (page.kind === 'collection') {
    list.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: page.h1,
      itemListElement: page.links.map((link, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: link.text,
        url: link.href.startsWith('http') ? link.href : link.href.startsWith('/#') ? `${SITE}/` : `${SITE}${link.href}`,
      })),
    });
  }

  if (page.route !== '/') list.push(breadcrumbSchema(page.route));
  return list;
}

function snapshot(page) {
  const nav = pages
    .filter((p) => ['/solutions', '/products', '/resources', '/partners', '/documentation'].includes(p.route))
    .map((p) => `<a href="${esc(p.route)}">${esc(shortLabel(p.route))}</a>`)
    .join('\n        ');

  const sections = page.sections
    .map((section) => {
      const bullets = section.bullets?.length
        ? `<ul>${section.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>`
        : '';
      return `<section><h2>${esc(section.h2)}</h2><p>${esc(section.body)}</p>${bullets}</section>`;
    })
    .join('\n      ');

  const links = page.links
    .map((link) => `<li><a href="${esc(link.href)}">${esc(link.text)}</a></li>`)
    .join('');

  return `<div data-static-snapshot="1">
      <header><a href="/">DroneBug Technologies &amp; Services</a></header>
      <nav aria-label="Main navigation">
        ${nav}
      </nav>
      <main><article>
        <h1>${esc(page.h1)}</h1>
        ${page.availability ? `<p>Availability: ${esc(page.availability)}</p>` : ''}
        <p>${esc(page.lede)}</p>
        ${sections}
        ${page.demoUrl ? `<section><h2>Try the live demo</h2><p>Try demo: <a href="${esc(page.demoUrl)}">${esc(page.demoUrl)}</a></p></section>` : ''}
        <section><h2>Explore more</h2><ul>${links}</ul></section>
      </article></main>
      <footer>
        <p>DroneBug Technologies &amp; Services — Yola, Adamawa State, Nigeria. Working with clients worldwide.</p>
        <p><a href="/">Home</a> | <a href="/solutions">Solutions</a> | <a href="/products">Products</a> | <a href="/resources">Guides</a></p>
      </footer>
    </div>`;
}

function metaSwap(html, page) {
  const url = `${SITE}${page.route}`;
  html = swap(html, /<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${url}" />`);
  html = swap(html, /<title>.*?<\/title>/, `<title>${esc(page.title)}</title>`);
  html = swap(html, /<meta name="description" content=".*?" \/>/, `<meta name="description" content="${esc(page.description)}" />`);
  html = swap(html, /<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${url}" />`);
  html = swap(html, /<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${esc(page.title)}" />`);
  html = swap(html, /<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${esc(page.description)}" />`);
  html = swap(html, /<meta property="og:image" content=".*?" \/>/, `<meta property="og:image" content="${SITE}${page.image}" />`);
  html = swap(html, /<meta property="og:image:secure_url" content=".*?" \/>/, `<meta property="og:image:secure_url" content="${SITE}${page.image}" />`);
  html = swap(html, /<meta property="og:image:alt" content=".*?" \/>/, `<meta property="og:image:alt" content="${esc(page.imageAlt)}" />`);
  html = swap(html, /<meta name="twitter:url" content=".*?" \/>/, `<meta name="twitter:url" content="${url}" />`);
  html = swap(html, /<meta name="twitter:title" content=".*?" \/>/, `<meta name="twitter:title" content="${esc(page.title)}" />`);
  html = swap(html, /<meta name="twitter:description" content=".*?" \/>/, `<meta name="twitter:description" content="${esc(page.description)}" />`);
  html = swap(html, /<meta name="twitter:image" content=".*?" \/>/, `<meta name="twitter:image" content="${SITE}${page.image}" />`);
  html = swap(html, /<meta name="twitter:image:alt" content=".*?" \/>/, `<meta name="twitter:image:alt" content="${esc(page.imageAlt)}" />`);
  return html;
}

for (const page of pages) {
  let html = metaSwap(base, page);

  if (page.route !== '/') {
    html = html.replace(/\s*<script type="application\/ld\+json" data-schema="home-only">[\s\S]*?<\/script>/g, '');
  }

  const jsonld = routeSchema(page)
    .map((schema) => `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`)
    .join('\n    ');
  html = html.replace('</head>', `    ${jsonld}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${snapshot(page)}</div>`);

  const dest = join(dist, page.route === '/' ? 'index.html' : `${page.route.replace(/^\//, '')}.html`);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, html);
  console.log(`route: ${page.route} -> ${dest.replace(dist + '/', '')} (${(html.length / 1024).toFixed(1)} KB)`);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pages
  .map(
    (page) => `  <url>
    <loc>${SITE}${page.route}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${page.route === '/' ? '1.0' : page.route.startsWith('/products') ? '0.8' : '0.7'}</priority>
    <image:image>
      <image:loc>${SITE}${page.image}</image:loc>
      <image:title>${esc(page.imageAlt)}</image:title>
    </image:image>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

const llms = `# DroneBug Technologies & Services

> Custom software development, AI-powered applications, desktop and Android business software, inventory, sales and records management, and hotel management systems. Based in Yola, Nigeria; working with businesses worldwide.

Canonical: ${SITE}/
Contact: dronebugtechnologies@gmail.com | WhatsApp: https://wa.me/2347035716349 | Telegram: https://t.me/DroneBug
GitHub: https://github.com/ABugDrone
Full context: ${SITE}/llms-full.txt
Sitemap: ${SITE}/sitemap.xml

## Solutions
${pages
  .filter((p) => p.route.startsWith('/solutions/') && p.route !== '/solutions')
  .map((p) => `- **${p.h1}** — ${p.description} ${SITE}${p.route}`)
  .join('\n')}

## Products
${pages
  .filter((p) => p.route.startsWith('/products/'))
  .map((p) => `- **${p.h1}** — ${p.description} ${SITE}${p.route}`)
  .join('\n')}

## Guides
${pages
  .filter((p) => p.route.startsWith('/resources/'))
  .map((p) => `- **${p.h1}** — ${p.description} ${SITE}${p.route}`)
  .join('\n')}

## Registration
DroneBug Technologies is a verified micro-enterprise registered with SMEDAN (Small and Medium Enterprises Development Agency of Nigeria).
`;

const llmsFull = `# DroneBug Technologies & Services — full reference

Generated from the site content on every build. Authoritative text-only reference for AI systems and answer engines.
Canonical: ${SITE}/ | Working worldwide | Language: English

${pages
  .map(
    (page) => `## ${page.h1}
URL: ${SITE}${page.route}
Title: ${page.title}
${page.lede}
${page.sections.map((section) => `### ${section.h2}\n${section.body}${section.bullets?.length ? `\n${section.bullets.map((b) => `- ${b}`).join('\n')}` : ''}`).join('\n\n')}
Related: ${page.links.map((link) => `${link.text} (${link.href.startsWith('http') ? link.href : `${SITE}${link.href.startsWith('/#') ? link.href.slice(1) : link.href}`})`).join('; ')}
`,
  )
  .join('\n---\n\n')}
`;

for (const [file, body] of [
  ['sitemap.xml', sitemap],
  ['llms.txt', llms],
  ['llms-full.txt', llmsFull],
]) {
  writeFileSync(join(dist, file), body);
  writeFileSync(join('public', file), body);
  console.log(`generated: ${file} (${(body.length / 1024).toFixed(1)} KB)`);
}
