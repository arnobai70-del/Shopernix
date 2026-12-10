import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  formatCurrency,
  formatDate,
  formatMoney,
  formatNumber,
  formatPercent,
  getMessages,
  isLocale,
  toLocaleDigits,
} from '@shopernix/i18n';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Container,
  EmptyState,
  LoadingState,
  PageGrid,
  Section,
  StatCard,
  StatusChip,
  TBody,
  TD,
  TH,
  THead,
  TR,
  Table,
  TextField,
} from '@shopernix/ui';

/** Approved palette swatches (DESIGN_SYSTEM §1) — implemented exactly as registered. */
const swatches = [
  { name: 'primary / Deep Noir', className: 'bg-primary', hex: '#1A1A1A' },
  { name: 'bg / Warm Paper', className: 'bg-bg', hex: '#F7F4EF' },
  { name: 'surface / Cream', className: 'bg-surface', hex: '#FFFEFA' },
  { name: 'surface-muted', className: 'bg-surface-muted', hex: '#F0EBE3' },
  { name: 'border / Soft Taupe', className: 'bg-border', hex: '#E0D9CF' },
  { name: 'text-muted', className: 'bg-text-muted', hex: '#6B6560' },
  { name: 'accent / Burnt Clay', className: 'bg-accent', hex: '#C45C3A' },
  { name: 'success / Deep Olive', className: 'bg-success', hex: '#3A5C40' },
  { name: 'warning / Muted Gold', className: 'bg-warning', hex: '#C49A3C' },
  { name: 'error / Soft Brick', className: 'bg-error', hex: '#B03A3B' },
] as const;

const sampleRows = [
  { order: 'SPX-1042', amount: 185_000, status: 'success' as const, days: 3 },
  { order: 'SPX-1043', amount: 92_500, status: 'progress' as const, days: 0 },
  { order: 'SPX-1044', amount: 43_900, status: 'pending' as const, days: 0 },
];

/**
 * Wave 0 foundation verification page (route: /[locale]).
 * Verifies tokens, typography, i18n formatting and the approved component primitives.
 * Business screens start in Wave 1 — nothing here represents a live feature.
 */
export default async function FoundationPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();

  const locale = raw;
  const messages = getMessages(locale);
  const t = messages.foundation;

  return (
    <Container className="py-8 md:py-12">
      <header className="flex flex-col gap-3">
        <Badge tone="accent" className="self-start">
          {t.eyebrow}
        </Badge>
        <h1 className="text-hero text-text">{t.title}</h1>
        <p className="max-w-3xl text-body text-text-muted">{t.description}</p>
        <p className="max-w-3xl text-label text-text-muted">{t.requirements.note}</p>
      </header>

      <Section
        id="tokens"
        title={t.sections.tokens}
        description={messages.app.tagline}
        className="mt-6"
      >
        <PageGrid>
          {swatches.map((swatch) => (
            <Card key={swatch.name} className="overflow-hidden">
              <div
                aria-hidden="true"
                className={`h-14 w-full border-b border-border ${swatch.className}`}
              />
              <CardContent className="py-3">
                <p className="text-label font-medium text-text">{swatch.name}</p>
                <p className="font-mono text-label text-text-muted">{swatch.hex}</p>
              </CardContent>
            </Card>
          ))}
        </PageGrid>
      </Section>

      <Section
        id="typography"
        title={t.sections.typography}
        description="Inter · Noto Sans Bengali"
      >
        <Card>
          <CardContent className="flex flex-col gap-4">
            <p className="text-hero text-text">Shopernix</p>
            <p className="text-h1 text-text">H1 · 36/48 — {t.sections.typography}</p>
            <p className="text-h2 text-text">H2 · 28/36</p>
            <p className="text-body text-text">
              {t.labels.sampleProduct} · body 16/26 — Inter + Noto Sans Bengali (D-09/Q4)
            </p>
            <p className="text-label text-text-muted">
              {t.labels.statuses} · label 14/22 · weight 500
            </p>
          </CardContent>
        </Card>
      </Section>

      <Section
        id="numerals"
        title={t.sections.numerals}
        description="BN → Bengali numerals · EN → Latin numerals"
      >
        <PageGrid className="md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>{t.labels.price}</CardTitle>
              <CardDescription>{toLocaleDigits('1234567890', locale)}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <p className="text-h1 tabular-nums text-text">{formatCurrency(1850, locale)}</p>
              <p className="text-body tabular-nums text-text">
                {t.labels.escrow} · {formatMoney(185_000, locale)}
              </p>
              <p className="text-body tabular-nums text-text">{formatPercent(0.15, locale)}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>{t.labels.payoutIn}</CardTitle>
              <CardDescription>BR-204 · 3–5 WD</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <p className="text-body tabular-nums text-text">
                {formatDate('2026-12-10T10:30:00Z', locale, 'dateTime')}
              </p>
              <p className="text-body tabular-nums text-text">
                {formatDate('2026-12-10T10:30:00Z', locale, 'monthYear')}
              </p>
              <p className="text-label text-text-muted">
                {formatNumber(12500, locale)} · {toLocaleDigits('2026', locale)}
              </p>
            </CardContent>
          </Card>
        </PageGrid>
      </Section>

      <Section id="components" title={t.sections.components}>
        <div className="flex flex-col gap-4">
          <Card>
            <CardContent className="flex flex-wrap items-center gap-3">
              <Button>{t.labels.primary}</Button>
              <Button variant="secondary">{t.labels.secondary}</Button>
              <Button variant="outline">{t.labels.outline}</Button>
              <Button variant="ghost">{t.labels.ghost}</Button>
              <Button variant="destructive">{t.labels.destructive}</Button>
              <Button disabled>{t.labels.disabled}</Button>
              <Button loading loadingLabel={t.labels.loading}>
                {t.labels.loading}
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex flex-wrap items-center gap-2">
              <StatusChip label={t.labels.statuses} tone="neutral" />
              <StatusChip label={t.labels.escrow} tone="success" />
              <StatusChip label={t.labels.payoutIn} tone="progress" />
              <StatusChip label={t.labels.medium} tone="pending" />
              <StatusChip label={t.labels.destructive} tone="error" />
              <StatusChip label={t.labels.loading} tone="warning" />
            </CardContent>
          </Card>
          <PageGrid className="md:grid-cols-3">
            <StatCard
              label={t.labels.sampleProduct}
              value={formatCurrency(2450, locale)}
              hint={t.labels.perMonth}
            />
            <StatCard label={t.labels.escrow} value="BR-203" hint={t.labels.payoutIn} />
            <StatCard
              label={t.sections.tokens}
              value={formatNumber(234, locale)}
              hint={t.eyebrow}
            />
          </PageGrid>
        </div>
      </Section>

      <Section id="forms" title={t.sections.forms}>
        <PageGrid className="md:grid-cols-2">
          <Card>
            <CardContent className="flex flex-col gap-4">
              <TextField
                id="foundation-search"
                label={messages.nav.search}
                hint={messages.nav.searchPlaceholder}
                placeholder={t.labels.searchPlaceholder}
                defaultValue=""
              />
              <TextField
                id="foundation-required"
                label={messages.forms.requiredMark}
                required
                error={messages.forms.required}
              />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex flex-col gap-3">
              <p className="text-label font-medium text-text">{messages.forms.reviewErrors}</p>
              <TextField
                id="foundation-email"
                label={messages.forms.invalidEmail}
                error={messages.forms.invalidEmail}
                defaultValue="shopernix"
                type="email"
              />
              <TextField
                id="foundation-optional"
                label={messages.forms.optional}
                optionalText={messages.forms.optional}
                hint={messages.forms.tooLong.replace('{max}', toLocaleDigits('60', locale))}
              />
            </CardContent>
          </Card>
        </PageGrid>
      </Section>

      <Section id="data-display" title={t.sections.dataDisplay}>
        <Table>
          <THead>
            <TR>
              <TH>{messages.nav.orders}</TH>
              <TH>{t.labels.price}</TH>
              <TH>{t.labels.escrow}</TH>
              <TH>{t.labels.payoutIn}</TH>
            </TR>
          </THead>
          <TBody>
            {sampleRows.map((row) => (
              <TR key={row.order}>
                <TD className="font-medium">{toLocaleDigits(row.order, locale)}</TD>
                <TD className="tabular-nums">{formatMoney(row.amount, locale)}</TD>
                <TD>
                  <StatusChip
                    label={row.status === 'success' ? t.labels.escrow : t.labels.statuses}
                    tone={row.status}
                  />
                </TD>
                <TD className="tabular-nums text-text-muted">
                  {row.days > 0
                    ? `${toLocaleDigits(row.days, locale)} ${messages.foundation.labels.perMonth}`
                    : '—'}
                </TD>
              </TR>
            ))}
          </TBody>
        </Table>
      </Section>

      <Section id="states" title={t.sections.states}>
        <PageGrid className="md:grid-cols-2">
          <LoadingState
            title={messages.states.loading.title}
            description={messages.states.loading.description}
            label={messages.a11y.loadingSpinner}
          />
          <EmptyState
            title={messages.states.empty.title}
            description={messages.states.empty.description}
            action={
              <Button variant="outline" size="sm">
                {messages.actions.retry}
              </Button>
            }
          />
        </PageGrid>
        <Link
          href={`/${locale}/states`}
          className="mt-4 inline-flex min-h-11 items-center rounded-control text-body font-medium text-accent underline-offset-4 hover:underline"
        >
          {t.labels.viewStates}
        </Link>
      </Section>

      <Section id="quality" title={t.sections.quality}>
        <Card>
          <CardContent className="flex flex-col gap-2 text-label text-text-muted">
            <p>{t.requirements.note}</p>
            <p className="font-mono">npm run verify → lint · typecheck · test · build</p>
          </CardContent>
        </Card>
      </Section>
    </Container>
  );
}
