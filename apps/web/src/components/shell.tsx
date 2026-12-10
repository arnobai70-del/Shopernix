import Link from 'next/link';
import { formatNumber, type Locale, type Messages } from '@shopernix/i18n';
import { Container } from '@shopernix/ui';
import { LocaleSwitch } from './locale-switch';

const navLinkClasses =
  'inline-flex min-h-11 items-center rounded-chip px-3 text-label font-medium text-text transition-colors hover:bg-surface-muted';

/** Persistent shell header (DESIGN_SYSTEM §8): brand, primary navigation, language switch. */
export function AppHeader({
  locale,
  localeTag,
  messages,
}: {
  locale: Locale;
  localeTag: string;
  messages: Messages;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface">
      <Container className="flex min-h-16 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2">
        <Link href={`/${locale}`} className="flex min-h-11 items-center gap-3">
          <span className="text-h2 font-semibold leading-none tracking-tight text-text">
            Shopernix
          </span>
          <span
            lang={localeTag}
            className="hidden max-w-64 text-label leading-tight text-text-muted lg:block"
          >
            {messages.app.tagline}
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-4">
          <nav aria-label={messages.nav.label}>
            <ul className="flex items-center gap-1">
              <li>
                <Link href={`/${locale}`} className={navLinkClasses}>
                  {messages.nav.home}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/states`} className={navLinkClasses}>
                  {messages.foundation.sections.states}
                </Link>
              </li>
            </ul>
          </nav>
          <LocaleSwitch locale={locale} switchLabel={messages.locale.switchLabel} />
        </div>
      </Container>
    </header>
  );
}

/** Shell footer. Footer destinations land in Wave 1, so they are listed as plain text for now. */
export function AppFooter({ locale, messages }: { locale: Locale; messages: Messages }) {
  const year = formatNumber(new Date().getFullYear(), locale);

  return (
    <footer className="border-t border-border bg-surface">
      <Container className="flex flex-col gap-4 py-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-h2 font-semibold text-text">Shopernix</p>
          <p className="text-label text-text-muted">{messages.foundation.eyebrow}</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-label text-text-muted">
          <li>{messages.footer.about}</li>
          <li>{messages.footer.help}</li>
          <li>{messages.footer.legal}</li>
          <li>{messages.footer.contact}</li>
        </ul>
        <p className="text-label text-text-muted">
          © {year} Shopernix — {messages.footer.copyright}
        </p>
      </Container>
    </footer>
  );
}
