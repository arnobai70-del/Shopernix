/**
 * Locale-aware formatting helpers (D-09/Q7, DESIGN_SYSTEM §2).
 *
 * Rules:
 * - Display-layer only. Money is stored and calculated in integer minor units (poisha);
 *   never parse formatted, localized strings for arithmetic.
 * - BN → Bengali numerals (`৳১,৮৫০`), EN → Latin numerals (`৳1,850`).
 * - G-03 default currency is BDT; callers may pass another ISO code once a decision is made.
 */
import { localeNumberingSystems, localeTags, type Locale } from './locales';

/** G-03 default assumption: BDT only. Change here (single place) if the decision changes. */
export const defaultCurrency = 'BDT';

/** Symbols used for the currencies the platform expects; unknown codes fall back to Intl. */
const currencySymbols: Record<string, string> = {
  BDT: '৳',
  USD: '$',
  EUR: '€',
};

const bengaliDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;
const asciiDigits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'] as const;

function numberingSystemOptions(locale: Locale): Intl.NumberFormatOptions {
  return { numberingSystem: localeNumberingSystems[locale] };
}

export function formatNumber(
  value: number,
  locale: Locale,
  options: Intl.NumberFormatOptions = {},
): string {
  if (!Number.isFinite(value)) return '';
  return new Intl.NumberFormat(localeTags[locale], {
    ...numberingSystemOptions(locale),
    ...options,
  }).format(value);
}

export type CurrencyFormatOptions = {
  currency?: string;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
  /** Hide the currency symbol (used inside dense tables where the column header carries it). */
  showSymbol?: boolean;
};

/** Formats an amount already expressed in major units (taka), e.g. `formatCurrency(1850, 'bn')`. */
export function formatCurrency(
  amount: number,
  locale: Locale,
  options: CurrencyFormatOptions = {},
): string {
  if (!Number.isFinite(amount)) return '';

  const {
    currency = defaultCurrency,
    minimumFractionDigits = 0,
    maximumFractionDigits = 2,
    showSymbol = true,
  } = options;

  const digits = formatNumber(amount, locale, {
    minimumFractionDigits,
    maximumFractionDigits,
  });

  if (!showSymbol) return digits;

  const symbol = currencySymbols[currency];
  if (symbol) return `${symbol}${digits}`;

  // Unknown currency: let Intl render symbol + digits so nothing is silently dropped.
  return new Intl.NumberFormat(localeTags[locale], {
    ...numberingSystemOptions(locale),
    style: 'currency',
    currency,
    currencyDisplay: 'narrowSymbol',
    minimumFractionDigits,
    maximumFractionDigits,
  }).format(amount);
}

/**
 * Formats integer minor units (poisha) for display — escrow, payout, wallet balances.
 * `formatMoney(185000, 'bn')` → `৳১,৮৫০.০০`
 */
export function formatMoney(
  minorUnits: number,
  locale: Locale,
  options: CurrencyFormatOptions & { exponent?: number } = {},
): string {
  if (!Number.isFinite(minorUnits)) return '';
  const { exponent = 2, ...rest } = options;
  const major = minorUnits / 10 ** exponent;
  return formatCurrency(major, locale, {
    minimumFractionDigits: exponent,
    maximumFractionDigits: exponent,
    ...rest,
  });
}

export function formatPercent(
  value: number,
  locale: Locale,
  options: Intl.NumberFormatOptions = {},
): string {
  if (!Number.isFinite(value)) return '';
  // `value` is a ratio (0.15 → ১৫%). Ratios are math-side values, not localized input.
  return new Intl.NumberFormat(localeTags[locale], {
    ...numberingSystemOptions(locale),
    style: 'percent',
    maximumFractionDigits: 2,
    ...options,
  }).format(value);
}

export type DateFormatStyle = 'date' | 'dateTime' | 'time' | 'monthYear';

const dateFormatOptions: Record<DateFormatStyle, Intl.DateTimeFormatOptions> = {
  date: { day: 'numeric', month: 'short', year: 'numeric' },
  dateTime: { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' },
  time: { hour: 'numeric', minute: '2-digit' },
  monthYear: { month: 'long', year: 'numeric' },
};

export function formatDate(
  value: Date | string | number,
  locale: Locale,
  style: DateFormatStyle = 'date',
): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(localeTags[locale], {
    ...numberingSystemOptions(locale),
    ...dateFormatOptions[style],
  }).format(date);
}

/** Converts ASCII digits to the locale's numerals (BN → Bengali). Non-digits are untouched. */
export function toLocaleDigits(value: string | number, locale: Locale): string {
  const text = String(value);
  if (localeNumberingSystems[locale] !== 'beng') return text;
  return text.replace(/[0-9]/g, (digit) => bengaliDigits[Number(digit)] ?? digit);
}

/** Normalises Bengali/Arabic-Indic digits to ASCII so parsing and maths stay language-independent. */
export function toAsciiDigits(value: string): string {
  let result = '';
  for (const char of value) {
    const bengaliIndex = bengaliDigits.indexOf(char as (typeof bengaliDigits)[number]);
    result += bengaliIndex === -1 ? char : (asciiDigits[bengaliIndex] ?? char);
  }
  return result;
}

/** Parses user-typed numeric input in any locale. Returns NaN when the input is not numeric. */
export function parseDecimal(value: string): number {
  const normalised = toAsciiDigits(value).replace(/[^\d.-]/g, '');
  if (normalised === '' || normalised === '-' || normalised === '.') return Number.NaN;
  return Number(normalised);
}
