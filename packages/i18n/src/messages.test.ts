/**
 * Message catalog contract. `en.ts` is typed against `Messages`, so shape drift is a compile
 * error — these tests guard the runtime side: key parity, no empty copy, matching placeholders,
 * and Bengali copy actually being Bengali (CLAUDE.md rule 6).
 */
import { describe, expect, it } from 'vitest';
import { bn, en } from './index';
import { getMessages, interpolate } from './index';
import { isLocale, localePath, resolveLocale } from './locales';

type Catalog = Record<string, unknown>;

function leafPaths(value: unknown, prefix = ''): string[] {
  if (value === null || typeof value !== 'object') return [prefix];
  return Object.entries(value as Catalog).flatMap(([key, child]) =>
    leafPaths(child, prefix ? `${prefix}.${key}` : key),
  );
}

function readPath(catalog: unknown, path: string): string {
  // `leafPaths` joins nested keys with '.', so resolve with the same separator.
  const leaf = path.split('.').reduce<unknown>((node, key) => {
    return node !== null && typeof node === 'object' ? (node as Catalog)[key] : undefined;
  }, catalog);
  return typeof leaf === 'string' ? leaf : '';
}

const bnPaths = leafPaths(bn).sort();
const enPaths = leafPaths(en).sort();

/** Keys that are intentionally Latin-only: the brand name and the English language label. */
const latinOnlyKeys = new Set(['app.name', 'locale.en']);

describe('catalog parity', () => {
  it('BN and EN expose exactly the same leaf keys', () => {
    expect(enPaths).toEqual(bnPaths);
  });

  it('has no empty copy in either catalog', () => {
    for (const path of bnPaths) {
      expect(readPath(bn, path).trim(), `bn.${path}`).not.toBe('');
      expect(readPath(en, path).trim(), `en.${path}`).not.toBe('');
    }
  });

  it('uses the same interpolation placeholders in both catalogs', () => {
    const placeholders = (text: string) => (text.match(/\{(\w+)\}/g) ?? []).sort();
    for (const path of bnPaths) {
      expect(placeholders(readPath(en, path)), `en.${path}`).toEqual(
        placeholders(readPath(bn, path)),
      );
    }
  });

  it('keeps Bangla catalog copy in Bengali script', () => {
    const bengali = /[\u0980-\u09FF]/;
    for (const path of bnPaths) {
      if (latinOnlyKeys.has(path)) continue;
      expect(bengali.test(readPath(bn, path)), `bn.${path} = ${readPath(bn, path)}`).toBe(true);
    }
  });
});

describe('interpolate', () => {
  it('replaces known placeholders and leaves unknown ones untouched', () => {
    expect(interpolate(bn.forms.tooShort, { min: 6 })).toBe('অন্তত 6 অক্ষর লিখুন');
    expect(interpolate('{a} {b}', { a: 'x' })).toBe('x {b}');
  });
});

describe('locale helpers', () => {
  it('falls back to Bangla for unknown locales (D-09/Q7)', () => {
    expect(resolveLocale('fr')).toBe('bn');
    expect(resolveLocale(undefined)).toBe('bn');
    expect(isLocale('en')).toBe(true);
    expect(isLocale('fr')).toBe(false);
  });

  it('builds locale-prefixed paths', () => {
    expect(localePath('bn')).toBe('/bn');
    expect(localePath('en', '/states')).toBe('/en/states');
    expect(localePath('bn', '/states')).toBe('/bn/states');
  });

  it('returns the requested dictionary', () => {
    expect(getMessages('en').nav.home).toBe('Home');
    expect(getMessages('bn').nav.home).toBe('হোম');
  });
});
