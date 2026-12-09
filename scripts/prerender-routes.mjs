// Post-build: duplicate dist/index.html to static route paths so cleanUrls
// serves the SPA shell for client-side routes even if rewrites are ignored.
// Each route copy gets its own OG/Twitter meta (title, description, image)
// so link previews show the respective product logo.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const site = 'https://www.dronebugtech.shop';

const routes = {
  products: {
    title: 'Our Products — DIRMS, DSMS & MyPettyTrading | DroneBug Technologies',
    description:
      'DIRMS inventory & POS software, the upcoming DSMS sheets companion, and MyPettyTrading offline Android bookkeeper — free, offline-first tools from DroneBug.',
    image: `${site}/og-card.png`,
    imageWidth: '1200',
    imageHeight: '630',
    imageAlt: 'DroneBug Technologies & Services logo with the slogan Precision systems. Simplified workflows.',
  },
  'products/dirms': {
    title: 'DIRMS v2.1.0 Storebox — Inventory & Records Management | DroneBug',
    description:
      'DIRMS v2.1.0 Storebox: offline-first POS, inventory & records with discount and coupon sales, global currency selection and clock-tamper guard. Free download for Windows.',
    image: `${site}/og-dirms.png`,
    imageWidth: '1200',
    imageHeight: '630',
    imageAlt: 'DIRMS v2.1.0 Storebox — offline inventory and POS software by DroneBug Technologies',
  },
  'products/dsms': {
    title: 'DSMS — Coming Soon | DroneBug Technologies',
    description:
      'DSMS (DroneBug Sheets Management System) — upcoming offline desktop companion: Organize, Analyze, Simplify, Achieve.',
    image: `${site}/og-dsms.png`,
    imageWidth: '1200',
    imageHeight: '630',
    imageAlt: 'DSMS — DroneBug Sheets Management System',
  },
  'products/mypettytrading': {
    title: 'MyPettyTrading — Offline Pocket Bookkeeper | DroneBug',
    description:
      'MyPettyTrading is a 100% offline Android bookkeeping app for petty traders, shops and stalls: sales, expenses, credit, inventory, receipts, and staff sync.',
    image: `${site}/og-mypettytrading.png`,
    imageWidth: '1200',
    imageHeight: '630',
    imageAlt: 'MyPettyTrading app icon and splash screen — offline bookkeeping for shops and stalls',
  },
  'privacy-policy': {
    title: 'Privacy Policy — MyPettyTrading | DroneBug Technologies',
    description:
      'Privacy Policy for the MyPettyTrading Android app: local-first shop data, Google AdMob advertising, permissions, and your privacy rights.',
    image: `${site}/og-card.png`,
    imageWidth: '1200',
    imageHeight: '630',
    imageAlt: 'DroneBug Technologies & Services logo with the slogan Precision systems. Simplified workflows.',
  },
  partners: {
    title: 'Our Partners | DroneBug Technologies',
    description:
      'Businesses running on DroneBug — from marts to mobile stores, our tools power daily sales across Nigeria.',
    image: `${site}/og-card.png`,
    imageWidth: '1200',
    imageHeight: '630',
    imageAlt: 'DroneBug Technologies & Services logo with the slogan Precision systems. Simplified workflows.',
  },
  documentation: {
    title: 'Documentation — How to Use DIRMS | DroneBug Technologies',
    description:
      'Step-by-step DIRMS documentation: install on Windows, add products, sell at the POS, print receipts, track credit and expenses, and back up your records.',
    image: `${site}/og-dirms.png`,
    imageWidth: '1200',
    imageHeight: '630',
    imageAlt: 'DIRMS v2.1.0 Storebox — offline inventory and POS software by DroneBug Technologies',
  },
};

/** Replace one tag's content / attribute safely (replacer fn avoids `$` pitfalls). */
function swap(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`pattern not found: ${pattern}`);
  return html.replace(pattern, () => replacement);
}

const base = readFileSync(join(dist, 'index.html'), 'utf8');

for (const [route, meta] of Object.entries(routes)) {
  const url = `${site}/${route}`;
  let html = base;
  html = swap(html, /<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${url}" />`);
  html = swap(html, /<title>.*?<\/title>/, `<title>${meta.title}</title>`);
  html = swap(
    html,
    /<meta name="description" content=".*?" \/>/,
    `<meta name="description" content="${meta.description}" />`,
  );
  html = swap(
    html,
    /<meta property="og:url" content=".*?" \/>/,
    `<meta property="og:url" content="${url}" />`,
  );
  html = swap(html, /<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${meta.title}" />`);
  html = swap(
    html,
    /<meta property="og:description" content=".*?" \/>/,
    `<meta property="og:description" content="${meta.description}" />`,
  );
  html = swap(
    html,
    /<meta property="og:image" content=".*?" \/>/,
    `<meta property="og:image" content="${meta.image}" />`,
  );
  html = swap(
    html,
    /<meta property="og:image:secure_url" content=".*?" \/>/,
    `<meta property="og:image:secure_url" content="${meta.image}" />`,
  );
  html = swap(
    html,
    /<meta property="og:image:width" content=".*?" \/>/,
    `<meta property="og:image:width" content="${meta.imageWidth}" />`,
  );
  html = swap(
    html,
    /<meta property="og:image:height" content=".*?" \/>/,
    `<meta property="og:image:height" content="${meta.imageHeight}" />`,
  );
  html = swap(
    html,
    /<meta property="og:image:alt" content=".*?" \/>/,
    `<meta property="og:image:alt" content="${meta.imageAlt}" />`,
  );
  html = swap(html, /<meta name="twitter:url" content=".*?" \/>/, `<meta name="twitter:url" content="${url}" />`);
  html = swap(html, /<meta name="twitter:title" content=".*?" \/>/, `<meta name="twitter:title" content="${meta.title}" />`);
  html = swap(
    html,
    /<meta name="twitter:description" content=".*?" \/>/,
    `<meta name="twitter:description" content="${meta.description}" />`,
  );
  html = swap(
    html,
    /<meta name="twitter:image" content=".*?" \/>/,
    `<meta name="twitter:image" content="${meta.image}" />`,
  );
  html = swap(
    html,
    /<meta name="twitter:image:alt" content=".*?" \/>/,
    `<meta name="twitter:image:alt" content="${meta.imageAlt}" />`,
  );
  html = html.split('"image": "https://www.dronebugtech.shop/og-card.png"').join(`"image": "${meta.image}"`);

  const dest = join(dist, `${route}.html`);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, html);
  console.log(`route OG: ${route}.html → ${meta.image}`);
}
