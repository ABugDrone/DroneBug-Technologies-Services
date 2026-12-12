import raw from './siteContent.json';

export interface ContentSection {
  h2: string;
  body: string;
  bullets?: string[];
}

export interface ContentLink {
  href: string;
  text: string;
}

export interface SitePage {
  route: string;
  kind: 'existing' | 'collection' | 'service' | 'product' | 'article';
  title: string;
  description: string;
  h1: string;
  lede: string;
  sections: ContentSection[];
  links: ContentLink[];
  image: string;
  imageAlt: string;
  lastmod: string;
  availability?: string;
  cta?: { href: string; label: string };
  demoUrl?: string;
  schema?: Record<string, unknown>;
}

export const SITE = raw.site as string;
export const PAGES = raw.pages as SitePage[];

/** Pages that have a dedicated React component already. */
export const EXISTING_ROUTES = new Set(PAGES.filter((p) => p.kind === 'existing').map((p) => p.route));

/** Pages rendered by the shared ContentPage component. */
export const CONTENT_PAGES = PAGES.filter((p) => p.kind !== 'existing');

export function getPage(route: string): SitePage | undefined {
  return PAGES.find((p) => p.route === route);
}
