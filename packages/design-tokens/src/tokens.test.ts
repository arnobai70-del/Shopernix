/**
 * Token parity: `tokens.ts` (JS surface) must mirror `tokens.css` (Tailwind source of truth).
 * If a value is edited in one file only, this test fails — the approved palette is locked by
 * DESIGN_SYSTEM.md §1–§4 / D-09 and must never drift between the two surfaces.
 *
 * Runs in the `node` environment (not jsdom): the shared vitest config defaults to jsdom for
 * React component tests, and jsdom rewrites `import.meta.url` to an `http://` URL, which makes
 * `fileURLToPath` throw "The URL must be of scheme file". This file only reads a CSS file, so
 * the real Node environment is both correct and faster.
 *
 * @vitest-environment node
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  colorTokens,
  fontFamilies,
  gridTokens,
  radiusTokens,
  spacingUnit,
  touchTargetSize,
  typeScale,
} from './tokens';

const css = readFileSync(fileURLToPath(new URL('./tokens.css', import.meta.url)), 'utf8');

function declarations(source: string): Map<string, string> {
  const found = new Map<string, string>();
  for (const match of source.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
    const [, name, value] = match;
    if (name && value) found.set(name, value.trim());
  }
  return found;
}

const vars = declarations(css);

function remToPx(value: string | undefined): number {
  if (!value) return Number.NaN;
  if (value.endsWith('rem')) return Number.parseFloat(value) * 16;
  if (value.endsWith('px')) return Number.parseFloat(value);
  return Number.NaN;
}

/** CSS custom property → key in `colorTokens`. */
const colorVarMap: Record<string, keyof typeof colorTokens> = {
  '--color-primary': 'primary',
  '--color-primary-hover': 'primaryHover',
  '--color-bg': 'bg',
  '--color-surface': 'surface',
  '--color-surface-muted': 'surfaceMuted',
  '--color-border': 'border',
  '--color-text': 'text',
  '--color-text-muted': 'textMuted',
  '--color-accent': 'accent',
  '--color-success': 'success',
  '--color-warning': 'warning',
  '--color-error': 'error',
};

describe('tokens.css ↔ tokens.ts parity', () => {
  it('defines a CSS variable for every colour token with the same hex value', () => {
    for (const [cssVar, tokenKey] of Object.entries(colorVarMap)) {
      const cssValue = vars.get(cssVar);
      expect(cssValue, cssVar).toBeDefined();
      expect(cssValue?.toLowerCase(), cssVar).toBe(colorTokens[tokenKey].toLowerCase());
    }
  });

  it('keeps the same radius scale', () => {
    expect(remToPx(vars.get('--radius-chip'))).toBe(radiusTokens.chip);
    expect(remToPx(vars.get('--radius-control'))).toBe(radiusTokens.control);
    expect(remToPx(vars.get('--radius-card'))).toBe(radiusTokens.card);
    expect(remToPx(vars.get('--radius-sheet'))).toBe(radiusTokens.sheet);
  });

  it('keeps the same type scale (size and line height)', () => {
    for (const step of ['hero', 'h1', 'h2', 'body', 'label'] as const) {
      expect(remToPx(vars.get(`--text-${step}`)), `--text-${step}`).toBe(typeScale[step].fontSize);
      expect(remToPx(vars.get(`--text-${step}--line-height`)), `--text-${step} line-height`).toBe(
        typeScale[step].lineHeight,
      );
    }
  });
});

describe('approved design constants (DESIGN_SYSTEM §1–§4)', () => {
  it('locks the owner-approved palette', () => {
    expect(colorTokens.primary).toBe('#1A1A1A'); // Deep Noir
    expect(colorTokens.bg).toBe('#F7F4EF'); // Warm Paper
    expect(colorTokens.surface).toBe('#FFFEFA'); // Cream
    expect(colorTokens.border).toBe('#E0D9CF'); // Soft Taupe
    expect(colorTokens.accent).toBe('#C45C3A'); // Burnt Clay
  });

  it('keeps the 4px spacing unit and the 44px minimum touch target (WCAG 2.1 AA)', () => {
    expect(spacingUnit).toBe(4);
    expect(touchTargetSize).toBeGreaterThanOrEqual(44);
  });

  it('matches the reference grid breakpoints', () => {
    expect(gridTokens.desktop.columns).toBe(12);
    expect(gridTokens.tablet.columns).toBe(8);
    expect(gridTokens.mobile.columns).toBe(4);
    expect(gridTokens.desktop.viewport + '').toBe('1440');
  });

  it('names the approved typefaces', () => {
    expect(fontFamilies.latin).toBe('Inter');
    expect(fontFamilies.bengali).toBe('Noto Sans Bengali');
  });
});
