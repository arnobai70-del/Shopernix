import { defaultLocale, type Locale } from './locales';
import { bn, type Messages } from './messages/bn';
import { en } from './messages/en';

export type { Messages };

export const dictionaries: Record<Locale, Messages> = { bn, en };

export function getMessages(locale: Locale): Messages {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

/** Replaces `{token}` placeholders in a message string. */
export function interpolate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

export { bn, en };
export { getMessages as getDictionary };
export * from './locales';
export * from './format';
