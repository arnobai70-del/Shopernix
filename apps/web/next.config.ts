import type { NextConfig } from 'next';

/**
 * Shopernix web shell (Wave 0).
 * Workspace packages export TypeScript sources directly, so they must be transpiled by Next.
 * D-05: Next.js powers SSR + PWA for every web surface.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@shopernix/design-tokens', '@shopernix/i18n', '@shopernix/ui'],
};

export default nextConfig;
