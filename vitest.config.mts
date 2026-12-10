import { defineConfig } from 'vitest/config';

/**
 * Shopernix test runner (Wave 0).
 * - jsdom so React components from @shopernix/ui can be rendered with Testing Library.
 * - `esbuild.jsx: 'automatic'` because tsconfig uses `jsx: preserve` for Next.js.
 * - Only first-party workspaces are scanned; build output and node_modules are excluded.
 */
export default defineConfig({
  // tsconfig keeps `jsx: preserve` for Next.js, which leaves raw JSX for Vite's import
  // analysis ("content contains invalid JS syntax"). Vite 8 transforms with oxc (Rolldown),
  // so the JSX runtime must be set there — an `esbuild` option is silently ignored.
  oxc: { jsx: { runtime: 'automatic' } },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
    include: ['apps/**/*.test.{ts,tsx}', 'packages/**/*.test.{ts,tsx}'],
    exclude: ['**/node_modules/**', '**/.next/**', '**/out/**', '**/build/**', '**/dist/**'],
    restoreMocks: true,
  },
});
