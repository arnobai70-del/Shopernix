import { NextResponse, type NextRequest } from 'next/server';
import { defaultLocale, locales } from '@shopernix/i18n';

/**
 * Next 16 proxy (replaces the deprecated `middleware` convention).
 * Every public URL is locale-prefixed (D-09/Q7): requests without a valid locale prefix are
 * redirected to the default locale (Bangla), so `/` never renders an unprefixed tree.
 */
export default function proxy(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split('/')[1] ?? '';

  if ((locales as readonly string[]).includes(firstSegment)) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = pathname === '/' ? `/${defaultLocale}` : `/${defaultLocale}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  /** Skip Next internals, API routes and static files. */
  matcher: ['/((?!_next|api|.*\\..*).*)'],
};
