import type { Metadata } from 'next';
import { Inter, Noto_Sans_Bengali } from 'next/font/google';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { getMessages, localeDirections, localeTags, locales, resolveLocale } from '@shopernix/i18n';
import { AppFooter, AppHeader } from '@/components/shell';
import '../globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ['bengali', 'latin'],
  variable: '--font-noto-sans-bengali',
  display: 'swap',
});

/**
 * Locale-prefixed root layout (D-09/Q7: Bangla default, visible EN switch).
 * Route group: /[locale]/... — unknown locales fall through to notFound().
 */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const active = resolveLocale(locale);
  const messages = getMessages(active);
  return {
    title: {
      default: messages.meta.homeTitle,
      template: `%s — ${messages.app.name}`,
    },
    description: messages.meta.homeDescription,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const active = resolveLocale(locale);
  if (!locales.includes(active as (typeof locales)[number]) || locale !== active) {
    notFound();
  }

  const messages = getMessages(active);

  return (
    <html
      lang={active}
      dir={localeDirections[active]}
      className={`${inter.variable} ${notoSansBengali.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-bg text-text">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[70] focus:rounded-control focus:bg-primary focus:px-4 focus:py-2 focus:text-label focus:text-surface"
        >
          {messages.app.skipToContent}
        </a>
        <AppHeader locale={active} localeTag={localeTags[active]} messages={messages} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <AppFooter locale={active} messages={messages} />
      </body>
    </html>
  );
}
