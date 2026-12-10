/**
 * Locale configuration — D-09/Q7: Bangla is the default language with a visible EN switch.
 * Bengali numerals in BN mode, English numerals in EN mode; financial maths is language-independent.
 */
export const locales = ['bn', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'bn';

/** Label of each language, always written in that language (CW-03 language picker). */
export const localeLabels: Record<Locale, string> = {
  bn: 'বাংলা',
  en: 'English',
};

/** Value for the `lang` attribute / Intl locale tag. */
export const localeTags: Record<Locale, string> = {
  bn: 'bn-BD',
  en: 'en-GB',
};

export const localeDirections: Record<Locale, 'ltr' | 'rtl'> = {
  bn: 'ltr',
  en: 'ltr',
};

/** Numeral system per locale (D-09/Q7). */
export const localeNumberingSystems: Record<Locale, 'beng' | 'latn'> = {
  bn: 'beng',
  en: 'latn',
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}

/** Returns a valid locale, falling back to the default (Bangla) instead of throwing. */
export function resolveLocale(value: unknown): Locale {
  return isLocale(value) ? value : defaultLocale;
}

/** Converts an internal path to a public, locale-prefixed path. */
export function localePath(locale: Locale, path = '/'): string {
  const normalised = path.startsWith('/') ? path : `/${path}`;
  return normalised === '/' ? `/${locale}` : `/${locale}${normalised}`;
}
