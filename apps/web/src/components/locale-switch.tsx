'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { localeLabels, locales, type Locale } from '@shopernix/i18n';

/**
 * BN/EN switch (CW-03, D-09/Q7). Keeps the current path and only swaps the locale prefix,
 * so the switcher never drops the user back to the home page.
 */
export function LocaleSwitch({
  locale,
  switchLabel,
  className,
}: {
  locale: Locale;
  /** Accessible name for the navigation landmark. */
  switchLabel: string;
  className?: string;
}) {
  const pathname = usePathname() ?? `/${locale}`;
  const segments = pathname.split('/');
  const rest = segments.length > 2 ? `/${segments.slice(2).join('/')}` : '';

  return (
    <nav aria-label={switchLabel} className={className}>
      <ul className="flex items-center gap-1 rounded-chip border border-border bg-surface p-0.5">
        {locales.map((target) => {
          const isActive = target === locale;
          const href = rest ? `/${target}${rest}` : `/${target}`;

          return (
            <li key={target}>
              {isActive ? (
                <span
                  aria-current="true"
                  className="inline-flex min-h-9 items-center rounded-chip bg-primary px-2.5 text-label font-medium text-surface"
                >
                  {localeLabels[target]}
                </span>
              ) : (
                <Link
                  href={href}
                  lang={target}
                  hrefLang={target}
                  className="inline-flex min-h-9 items-center rounded-chip px-2.5 text-label font-medium text-text-muted transition-colors hover:bg-surface-muted hover:text-text"
                >
                  {localeLabels[target]}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
