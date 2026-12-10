/**
 * Shopernix design tokens (JS/TS surface).
 * Mirrors `tokens.css`, which is the CSS source of truth for Tailwind utilities.
 * Use this module where CSS classes cannot reach — charts, canvas, PDF/label print, tests.
 * Source: DESIGN_SYSTEM.md §1–§4 (D-09). Do not add values that are not in the approved register.
 */

export const colorTokens = {
  primary: '#1A1A1A',
  primaryHover: '#111111',
  bg: '#F7F4EF',
  surface: '#FFFEFA',
  surfaceMuted: '#F0EBE3',
  border: '#E0D9CF',
  text: '#1A1A1A',
  textMuted: '#6B6560',
  accent: '#C45C3A',
  success: '#3A5C40',
  warning: '#C49A3C',
  error: '#B03A3A',
} as const;

export type ColorToken = keyof typeof colorTokens;

export const radiusTokens = {
  chip: 6,
  control: 10,
  card: 14,
  sheet: 18,
} as const;

export type TypeToken = 'hero' | 'h1' | 'h2' | 'body' | 'label';

export const typeScale: Record<TypeToken, { fontSize: number; lineHeight: number }> = {
  hero: { fontSize: 48, lineHeight: 64 },
  h1: { fontSize: 36, lineHeight: 48 },
  h2: { fontSize: 28, lineHeight: 36 },
  body: { fontSize: 16, lineHeight: 26 },
  label: { fontSize: 14, lineHeight: 22 },
};

export const gridTokens = {
  desktop: { viewport: 1440, columns: 12, margin: 64, gutter: 24 },
  tablet: { viewport: 834, columns: 8, margin: 32, gutter: 16 },
  mobile: { viewport: 390, columns: 4, margin: 16, gutter: 12 },
} as const;

/** Spacing is a multiple of 4px (DESIGN_SYSTEM §4). */
export const spacingUnit = 4;

/** Minimum touch target 44×44 (DESIGN_SYSTEM §4, WCAG 2.1 AA). */
export const touchTargetSize = 44;

export const fontFamilies = {
  latin: 'Inter',
  bengali: 'Noto Sans Bengali',
} as const;
