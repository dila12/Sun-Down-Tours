/**
 * Typed locale facade for the Angular app.
 *
 * Raw locale/slug data lives in `site data.mjs` (shared with the Node build
 * scripts). This module adds the app only, strongly typed metadata (labels,
 * flags, og:locale) plus small helpers.
 */

import {
  LOCALES as RAW_LOCALES,
  DEFAULT_LOCALE as RAW_DEFAULT_LOCALE,
  NON_DEFAULT_LOCALES as RAW_NON_DEFAULT_LOCALES,
  INDEXABLE_LOCALES as RAW_INDEXABLE_LOCALES,
} from './site-data.mjs';
import type { Locale } from './site-data.mjs';

export type { Locale } from './site-data.mjs';

export const LOCALES = RAW_LOCALES as readonly Locale[];
export const INDEXABLE_LOCALES = RAW_INDEXABLE_LOCALES as readonly Locale[];
export const DEFAULT_LOCALE: Locale = RAW_DEFAULT_LOCALE;
export const NON_DEFAULT_LOCALES = RAW_NON_DEFAULT_LOCALES as readonly Locale[];

export interface LocaleMeta {
  /** Internal locale code / URL prefix (empty prefix for the default locale). */
  code: Locale;
  /** Native language label shown in the switcher. */
  label: string;
  /** flagcdn country code used for the switcher flag. */
  flag: string;
  /** `og:locale` value (e.g. `de_DE`). */
  ogLocale: string;
  /** `<html lang>` value. */
  htmlLang: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: { code: 'en', label: 'English', flag: 'gb', ogLocale: 'en_GB', htmlLang: 'en-GB' },
  de: { code: 'de', label: 'Deutsch', flag: 'de', ogLocale: 'de_DE', htmlLang: 'de-DE' },
  fr: { code: 'fr', label: 'Francais', flag: 'fr', ogLocale: 'fr_FR', htmlLang: 'fr-FR' },
  it: { code: 'it', label: 'Italiano', flag: 'it', ogLocale: 'it_IT', htmlLang: 'it-IT' },
  es: { code: 'es', label: 'Espanol', flag: 'es', ogLocale: 'es_ES', htmlLang: 'es-ES' },
  pl: { code: 'pl', label: 'Polski', flag: 'pl', ogLocale: 'pl_PL', htmlLang: 'pl-PL' },
  ru: { code: 'ru', label: 'Русский', flag: 'ru', ogLocale: 'ru_RU', htmlLang: 'ru-RU' },
  nl: { code: 'nl', label: 'Nederlands', flag: 'nl', ogLocale: 'nl_NL', htmlLang: 'nl-NL' },
  ja: { code: 'ja', label: '日本語', flag: 'jp', ogLocale: 'ja_JP', htmlLang: 'ja-JP' },
  zh: { code: 'zh', label: '繁體中文', flag: 'tw', ogLocale: 'zh_TW', htmlLang: 'zh-Hant' },
};

export function isLocale(value: string | null | undefined): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}

export function isIndexableLocale(locale: Locale): boolean {
  return (INDEXABLE_LOCALES as readonly string[]).includes(locale);
}

/**
 * Parses the active locale from a URL path. The first path segment is treated
 * as a locale prefix only when it matches a known non default locale.
 */
export function localeFromUrl(url: string): Locale {
  const clean = (url || '/').split('#')[0].split('?')[0];
  const first = clean.split('/').filter(Boolean)[0];
  return isLocale(first) && first !== DEFAULT_LOCALE ? first : DEFAULT_LOCALE;
}
