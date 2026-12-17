/** Astro `base` and Workers assets.base_path. Keep in sync with astro.config.mjs and wrangler.jsonc. */
export const BASE_PATH = '/blog/livestock';

export const SITE = {
  name: 'Oriz Livestock',
  url: `https://oriz.in${BASE_PATH}/`,
  tagline: 'Cattle, buffalo, goat and poultry care in India, explained',
  description:
    'Plain guides to livestock care, disease prevention, feed, dairy business and government schemes in India, with dated DAHD, NDDB and ICAR sources.',
  locale: 'en_IN',
  defaultOgImage: 'og-default.png',
};

export const AUTHOR_URL = 'https://oriz.in/about/';
export const PRIVACY_HREF = 'https://oriz.in/legal/privacy/';
export const SOURCE_HREF = 'https://github.com/chirag127/oriz-read-guides-livestock';
export const PAGE_SIZE = 20;

/** Absolute URL for a path inside this hub ("credit-cards/" or "/credit-cards/"). */
export function absoluteUrl(path: string): string {
  return new URL(path.replace(/^\/+/, ''), SITE.url).href;
}

/** Site-relative href with the base path: "/loans/" becomes "/blog/livestock/loans/". */
export function withBase(path: string): string {
  return `${BASE_PATH}/${path.replace(/^\/+/, '')}`;
}
