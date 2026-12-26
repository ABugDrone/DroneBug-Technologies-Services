# DroneBug Technologies & Services

> Lightweight desktop tools, AI-powered software, Mobile Apps, Websites, Tech Education and Expert Tech consultancy — we cut costs, eliminate busywork, and accelerate growth with powerful, effortless automation.

[![Live](https://img.shields.io/badge/live-www.dronebugtech.shop-0ea5e9?style=for-the-badge)](https://www.dronebugtech.shop)
[![Mirror](https://img.shields.io/badge/mirror-dronebug.vercel.app-64748b?style=for-the-badge)](https://dronebug.vercel.app)
[![SMEDAN Verified](https://img.shields.io/badge/SMEDAN-Verified-10b981?style=for-the-badge)](https://www.dronebugtech.shop)
[![Vite](https://img.shields.io/badge/Vite-5.4-646cff?logo=vite)](https://vitejs.dev)
[![React 19](https://img.shields.io/badge/React-19-61dafb?logo=react)](https://react.dev)

**Live site:** https://www.dronebugtech.shop (canonical) — mirror `https://dronebug.vercel.app` 308 → canonical
**Previous host:** https://c23e91e1.mydala.app (Dala)  
**Repository:** https://github.com/ABugDrone/DroneBug-Technologies-Services

---

## Features

- **Solutions Bento** — Desktop / AI & ML / Mobile / Fullstack Web / Branding & Design / Tech Education
- **Product pricing** — DIRMS Storebox Starter, Professional, Ultimate and Royal Elite, plus MyPettyTrading licence and multi-user unlock. Sales enquiries open through icon-only WhatsApp and Gmail routes.
- **SMEDAN Trust Bar** — Verified micro-enterprise badge with certificate modal (`storage.googleapis.com/.../DroneBug_SMEDAN_CERTIFICATE.pdf`)
- **Framer Motion** hero mesh + glassmorphism UI, dark/light toggle, share API, responsive Navbar

## Stack

Vite 5 + React 19 + TypeScript 5.8 + Tailwind CSS v4 + shadcn/ui (Radix) + Framer Motion + @phosphor-icons/react + Sonner + React Router 7

## Quick Start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production -> dist/
npm run preview  # preview build
npm run typecheck
```

Requires **Node 20+** (recommended 20 or 22 LTS). Node 24 also works.

## Project Structure

```
src/
├── components/
│   ├── Hero.tsx
│   ├── Navbar.tsx
│   ├── SolutionsBento.tsx
│   ├── PricingAndAssessment.tsx
│   ├── SmedanTrustAndFooter.tsx
│   ├── PaymentModal.tsx
│   └── ui/               # shadcn/ui
├── data/
│   ├── dronebugData.ts   # BRAND, SOCIAL_LINKS, STATS, SERVICES, PRICING_TIERS, PAYMENT_CHANNELS
│   ├── productsData.ts   # product metadata, feature chapters, partner logo registry
│   ├── siteContent.json  # single source of truth for every SEO page and product page
│   └── siteContent.ts    # typed access to siteContent.json
├── pages/
│   ├── ContentPage.tsx   # shared renderer for solutions, products and guide pages
│   └── ...               # dedicated pages for Home, Products, DIRMS, DSMS, etc.
├── lib/utils.ts
├── App.tsx
└── main.tsx

scripts/prerender-routes.mjs  # per-route HTML, schema, sitemap, llms.txt, llms-full.txt
```

Key config:
- `vite.config.ts` — alias `@` → `./src`, port 3000, host true
- `vercel.json` — Vite framework, SPA rewrite `/(.*)` → `/index.html`, 308 redirects `vercel.app` + apex → `www.dronebugtech.shop`, security headers
- `index.html` — SEO / OG point to `https://www.dronebugtech.shop` with JSON-LD (Organization, FAQPage, Offer, Breadcrumbs) + local `og-card.png`, `og-mypettytrading.png`, `og-dirms.png`, `og-dsms.png` (1200x630) and `logo.png` (512x512)
- `public/` — `sitemap.xml`, `robots.txt`, `llms.txt`, `site.webmanifest`, `og-card.png`, `og-dirms.png`, `og-dsms.png`, `og-mypettytrading.png`, `logo.png` (all canonical)
- `src/data/dronebugData.ts` — single source of truth. `CANONICAL_URL` = `https://www.dronebugtech.shop`

## Important Links (edit in `src/data/dronebugData.ts`)

| Key | Value |
|-----|-------|
| WhatsApp | `https://wa.me/2347035716349` |
| Email | `dronebugtechnologies@gmail.com` |
| Selar checkout | `https://selar.com/974809781i` |
| OPay / Moniepoint | `7035716349` (Abdulazeez Yunusa) |
| SMEDAN cert | `https://storage.googleapis.com/.../DroneBug_SMEDAN_CERTIFICATE.pdf` |
| Logo | `public/logo.png` (512x512 mark) |
| Social preview | `public/og-card.png` (1200x630) |

## Deploy to Vercel

This repo is configured for **Vercel** as `www.dronebugtech.shop` (canonical). Mirror `dronebug.vercel.app` 308 → canonical.

1. Import `ABugDrone/DroneBug-Technologies-Services` in Vercel dashboard
2. Framework preset: **Vite** (auto-detected via `vercel.json`)
3. Build command: `pnpm run build` — Output: `dist`
4. Domains: `www.dronebugtech.shop` (primary), `dronebugtech.shop` → `www`, `dronebug.vercel.app` → `www` (all set in `vercel.json` redirects)
5. Every `git push` to `main` auto-deploys; PRs get preview deployments

Alternatively via CLI:

```bash
npm i -g vercel
vercel --prod
vercel domains add www.dronebugtech.shop
```

## Domain History

- `c23e91e1.mydala.app` → `dronebug.vercel.app` → **`www.dronebugtech.shop`** (canonical since 2026-08-28)
- `CANONICAL_URL` = `https://www.dronebugtech.shop` in `src/data/dronebugData.ts:3`
- `robots.txt` / `sitemap.xml` / `llms.txt` / `og:image` all served from canonical
- Local social cards (1200x630) and `logo.png` (512x512) are composed only from the supplied rebrand artwork and served directly for reliable previews (no hotlink dependency)
- Industry SEO: `canonical` + JSON-LD (Organization/FAQ/Service/Offer/Breadcrumbs) + `llms.txt` for AI GE

## SEO and AI Verification

```bash
curl -I https://www.dronebugtech.shop/robots.txt          # Sitemap: https://www.dronebugtech.shop/sitemap.xml
curl https://www.dronebugtech.shop/sitemap.xml             # 28 URLs with image entries and real lastmod dates
curl https://www.dronebugtech.shop/llms.txt                # AI crawlable index
curl https://www.dronebugtech.shop/llms-full.txt           # full text of every page, generated at build
curl https://www.dronebugtech.shop/solutions/hotel-management-software | grep -o '<h1>[^<]*<' # real HTML content
# View Source → <link rel="canonical"> + <meta property="og:image"> = www.dronebugtech.shop/og-card.png
# Rich Results: https://search.google.com/test/rich-results
# OG: https://www.opengraph.xyz/  https://cards-dev.twitter.com/validator
```

## Faster discovery by other search engines

`npm run submit` sends every URL in `public/sitemap.xml` to IndexNow, which notifies Bing, Yandex and other participating search engines. The key file is served at the site root. Run it after publishing new pages or updating important content.

## Version history

- 2026-12-26 Renamed videos 21 to 23 to their proper lesson names — "21 Backup and Restore", "22 Import and Export Data", "23 Daily Business Pack" — replacing the identical generic YouTube title that YouTube returned for all three. Updated the playlist, crawler-visible content and AI context files.
- 2026-12-25 Added videos 21 to 23 to the documentation playlist, bringing it to 23 lessons. Each is labelled with its exact original YouTube title, which is currently the same channel-wide title "Dronebug Technologies & Services Software Products." for all three; the section intro and crawler-visible content were updated to match.
- 2026-12-23 Added the remaining 10 DIRMS Storebox video tutorials (11 to 20) to the documentation page, each labelled with its exact original YouTube title, bringing the playlist to 20 lessons. Updated the section intro, crawler-visible content and generated AI files.
- 2026-12-22 Updated DIRMS Storebox Starter pricing to NGN 30,000 - 60,000 one-time depending on business and use case, stating that technical support may or may not be included and all cloud services are additional fees. Applied to the pricing card, crawler copy, structured Offer schema and generated AI files.
- 2026-12-22 Labelled the documentation video playlist "Getting started with DIRMS Storebox".
- 2026-12-22 Replaced the "Coming soon" video placeholders on the documentation page with the 10 real DIRMS Storebox walkthroughs, each labelled with its exact original YouTube title. Added a Supabase-style embedded player with a lesson playlist, Previous/Next controls and a YouTube link that plays directly on the page with no API key. The same 10 labels are included in the crawler-visible content and AI context files.
- 2026-12-15 Corrected the Gmail icon: the earlier SVG was the Google G mark. Replaced it with the official multicolour Gmail envelope, visually verified in the pricing buttons and contact cards.
- 2026-12-15 Renamed every visible DIRMS reference on the product page to DIRMS Storebox, including the page title, heading, breadcrumb, image alt text, download buttons, body copy, crawler content and schema name. The page URL and download links are unchanged.
- 2026-12-15 Replaced every email icon with the modern Gmail brand icon, including pricing sales buttons, footer contact cards and product support buttons.
- 2026-12-15 Simplified the DIRMS Storebox Starter branch-sharing wording into short, plain points in the pricing card and crawler copy.
- 2026-12-15 Replaced consultation pricing with product pricing. The homepage now shows four DIRMS Storebox plans and MyPettyTrading licence options, with icon-only WhatsApp and Gmail sales routes. Crawler content, structured pricing data and generated AI files match the new prices. Per-plan Selar checkout links will be wired in when the URLs are supplied.
- 2026-12-13 Aligned the crawler-visible BizAdvisor demo label with the in-app panel: both now say "Try demo" and link to https://biz-advisor.vercel.app.
- 2026-12-12 BizAdvisor corrected from the live site: it is an AI-powered business advisor in seven languages, not a money tracker. Added a padded Try demo panel containing https://biz-advisor.vercel.app, rendered both in the app and in the crawler-visible page.
- 2026-12-12 Product naming and new listing: Amirable Suite is now Desktop Hotel Management(Offline first); ShamHaleen Easy Buy is now Customized android business app(Offline first). Added Mobile Sheet Tool(offline), based on the real private Mobgal Khairu Android registry project, to the products list. Previous slugs redirect to the canonical pages.
- 2026-12-12 Canonical product names: Business Pilot AI, Customized android business app(Offline first) (customized Android app for business use) and DroneBug Business Ledger. Product slugs, navigation, schema, sitemap, AI context files and GitHub repository homepages updated; every previous slug permanently redirects to the canonical page.
- 2026-12-12 Business Pilot AI description corrected from the verified Africa Deep Tech Challenge 2026 submission: an offline business assistant for ordinary laptops with task scheduling, spreadsheet analysis, local knowledge search with English and Hausa chat, and financial reporting. The challenge repo is linked from the product page.
- 2026-12-12 Product renaming. FinVault is now BizAdvisor, with its live preview at https://biz-advisor.vercel.app; the copy states that backend work, model training and frontend polish are still in progress. ORGs is now Business Pilot AI. Old URLs permanently redirect to the new product pages, and all internal links, schema, sitemap and AI context files have been regenerated.
- 2026-12-12 Inventory and POS cluster, priority one. Added two solution pages (Android inventory and POS apps, POS system for PC) and three buying guides (Android app versus desktop POS, supermarket inventory management, barcode and thermal receipt setup), with cross-links from home, solutions, products and resources. Product pages now declare honest availability: DIRMS is the only free download, MyPettyTrading is heading to Google Play, and all other products are demo or licence by enquiry. Sitemap grew from 23 to 28 URLs and llms-full.txt from 43 KB to 54 KB.
- 2026-12-12 Global search visibility release. Every route now ships real, crawler-visible HTML with headings, body copy and internal links instead of an empty application shell. Added four solution pages (custom software development, AI-powered applications, inventory and records management, hotel management), six product pages drawn from verified ABugDrone repositories (Desktop Hotel Management(Offline first), DroneBug Business Ledger, Customized android business app(Offline first), FinVault, ORGs, JM News CMS) and three practical buying guides, with navigation and footer links throughout. Schema is now scoped per page: false site search and invalid homepage breadcrumbs removed, LocalBusiness and Worldwide service area added, and product, service, article, collection and how-to schemas generated per route. Sitemap, llms.txt and llms-full.txt are generated from one content model at build time; llms-full.txt grew from 3.6 KB to 42 KB. Supplied logos and screenshots were re-encoded to WebP at display size without redrawing, cutting image payload from 43.2 MB to 1.4 MB and total dist from 59 MB to 21 MB. Added an IndexNow key and `npm run submit` for faster discovery by Bing, Yandex and other engines.
- 2026-12-09 Social previews rebuilt at 1200x630 from the supplied artwork, with a clean 512x512 schema logo, refreshed OG/Twitter copy, alt text and theme colours; per-product cards for DIRMS, DSMS and MyPettyTrading.
- 2026-12-09 Brand refresh: latest DroneBug rebrand logo applied across the header, hero, footer and social preview. Light and dark themes retuned to the logo's cyan, teal, lime and deep-navy palette, with tighter logo presentation and calmer surfaces. Homepage slogan and value proposition rewritten. DIRMS updated to v2.1.0 Storebox with six additional annotated feature screens; four new partner logos added.
- 2026-11-19 AdMob and Play verification: `app-ads.txt` published at the root; privacy policy expanded with SDK, consent, data and permission detail.
- 2026-11-17 MyPettyTrading product page and public privacy policy added, including direct WhatsApp acquisition link.
- 2026-11-14 Partner logo registry added; new partner logos are registered through `PARTNER_LOGOS` in `src/data/productsData.ts`.

## Contact

- WhatsApp: [+234 703 571 6349](https://wa.me/2347035716349)
- Telegram: [@DroneBug](https://t.me/DroneBug)
- Email: [dronebugtechnologies@gmail.com](https://mail.google.com/mail/?view=cm&fs=1&to=dronebugtechnologies@gmail.com)
- Facebook: [DroneBug](https://www.facebook.com/profile.php?id=100085447531492)

---

© 2026 DroneBug Technologies & Services. SMEDAN Verified Micro Enterprise.
