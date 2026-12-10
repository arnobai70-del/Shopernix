/**
 * Locale formatting contract (D-09/Q7, DESIGN_SYSTEM §2).
 * BN → Bengali numerals, EN → Latin numerals; money helpers never take formatted strings.
 */
import { describe, expect, it } from 'vitest';
import {
  defaultCurrency,
  formatCurrency,
  formatDate,
  formatMoney,
  formatNumber,
  formatPercent,
  parseDecimal,
  toAsciiDigits,
  toLocaleDigits,
} from './format';

describe('formatNumber', () => {
  it('uses Bengali numerals for BN and Latin numerals for EN', () => {
    expect(formatNumber(12500, 'bn')).toBe('১২,৫০০');
    expect(formatNumber(12500, 'en')).toBe('12,500');
  });

  it('returns an empty string for non-finite input instead of NaN text', () => {
    expect(formatNumber(Number.NaN, 'bn')).toBe('');
    expect(formatNumber(Number.POSITIVE_INFINITY, 'en')).toBe('');
  });
});

describe('formatCurrency', () => {
  it('defaults to BDT (G-03) and prefixes the taka symbol', () => {
    expect(defaultCurrency).toBe('BDT');
    expect(formatCurrency(1850, 'bn')).toBe('৳১,৮৫০');
    expect(formatCurrency(1850, 'en')).toBe('৳1,850');
  });

  it('can hide the symbol for dense table columns', () => {
    expect(formatCurrency(1850, 'en', { showSymbol: false })).toBe('1,850');
  });

  it('falls back to Intl for currencies without a configured symbol', () => {
    expect(formatCurrency(1850, 'en', { currency: 'JPY' })).toContain('1,850');
  });
});

describe('formatMoney', () => {
  it('converts integer minor units (poisha) to major units', () => {
    expect(formatMoney(185_000, 'bn')).toBe('৳১,৮৫০.০০');
    expect(formatMoney(185_000, 'en')).toBe('৳1,850.00');
  });
});

describe('formatPercent', () => {
  it('formats a ratio as a localized percentage', () => {
    expect(formatPercent(0.15, 'bn')).toBe('১৫%');
    expect(formatPercent(0.15, 'en')).toBe('15%');
  });
});

describe('formatDate', () => {
  it('renders dates with locale numerals', () => {
    expect(formatDate('2026-12-10T10:30:00Z', 'bn', 'date')).toContain('২০২৬');
    expect(formatDate('2026-12-10T10:30:00Z', 'en', 'date')).toContain('2026');
  });

  it('returns an empty string for an unparseable date', () => {
    expect(formatDate('not-a-date', 'bn')).toBe('');
  });
});

describe('numeral conversion', () => {
  it('converts ASCII digits to Bengali numerals for BN only', () => {
    expect(toLocaleDigits('1234567890', 'bn')).toBe('১২৩৪৫৬৭৮৯০');
    expect(toLocaleDigits(42, 'en')).toBe('42');
  });

  it('normalises Bengali digits back to ASCII', () => {
    expect(toAsciiDigits('১২৩')).toBe('123');
    expect(toAsciiDigits('abc')).toBe('abc');
  });
});

describe('parseDecimal', () => {
  it('parses localized user input into a language-independent number', () => {
    expect(parseDecimal('১,৮৫০.৫০')).toBe(1850.5);
    expect(parseDecimal('৳ 1,850')).toBe(1850);
  });

  it('returns NaN for empty or non-numeric input', () => {
    expect(parseDecimal('')).toBeNaN();
    expect(parseDecimal('abc')).toBeNaN();
    expect(parseDecimal('-')).toBeNaN();
  });
});
