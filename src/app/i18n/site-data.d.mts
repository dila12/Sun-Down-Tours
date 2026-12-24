export type Locale = 'en' | 'de' | 'fr' | 'it' | 'es' | 'pl' | 'ru' | 'nl' | 'ja' | 'zh';

export type PageKind =
  | 'home'
  | 'toursHub'
  | 'services'
  | 'about'
  | 'contact'
  | 'tour'
  | 'content'
  | 'destination'
  | 'guide'
  | 'utility';

export interface PageData {
  id: string;
  kind: PageKind;
  index: boolean;
  /**
   * When set, only these locales are sitemap/hreflang/indexable for the page
   * (even if `index` is true). Omit to allow all {@link INDEXABLE_LOCALES}.
   */
  indexLocales?: Locale[];
  priority?: number;
  changefreq?: string;
  days?: number;
  slugs: Record<Locale, string>;
}

export interface Alternate {
  hreflang: string;
  href: string;
}

export const BASE_URL: string;
export const LOCALES: Locale[];
/** Locales included in sitemap + hreflang (excludes unfinished translations). */
export const INDEXABLE_LOCALES: Locale[];
export const DEFAULT_LOCALE: Locale;
export const NON_DEFAULT_LOCALES: Locale[];
/** Unsupported ISO 639-1 prefixes including `en` (301 → English path). */
export const DORMANT_LOCALE_PREFIXES: string[];
export const HREFLANG: Record<Locale, string>;
export const PAGES: PageData[];
/** Legacy flat English guide/hub slugs → page ids for permanent redirects. */
export const LEGACY_GUIDE_REDIRECTS: Record<string, string>;
/** Former English tour slugs → page ids. */
export const LEGACY_TOUR_REDIRECTS: Record<string, string>;
/** Former English destination slugs → page ids. */
export const LEGACY_DEST_REDIRECTS: Record<string, string>;
/** Former English utility/policy slugs → page ids. */
export const LEGACY_POLICY_REDIRECTS: Record<string, string>;

export function getPage(id: string): PageData | undefined;
export function getIndexableLocalesForPage(page: PageData | undefined): Locale[];
export function isPageIndexable(page: PageData | undefined, locale: Locale): boolean;
export function buildPath(id: string, locale: Locale): string;
export function buildUrl(id: string, locale: Locale): string;
export function buildAlternates(id: string): Alternate[];

export const JA_READY_PAGE_IDS: Set<string>;
export const ZH_READY_PAGE_IDS: Set<string>;
export function isPageReadyInLocale(pageId: string, locale: Locale): boolean;
