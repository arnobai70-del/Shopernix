import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getMessages, isLocale } from '@shopernix/i18n';
import {
  AlertIcon,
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
  Skeleton,
  StatusChip,
} from '@shopernix/ui';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const messages = getMessages(isLocale(locale) ? locale : 'bn');
  return { title: messages.meta.statesTitle, description: messages.meta.statesDescription };
}

/**
 * State-pattern reference page (route: /[locale]/states) — D-09/Q3.
 * Every list, form and data view must express one of these states; status is never colour-only.
 */
export default async function StatesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();

  const messages = getMessages(raw);
  const s = messages.states;

  return (
    <Container className="py-8 md:py-12">
      <header className="flex flex-col gap-3">
        <h1 className="text-h1 text-text">{messages.meta.statesTitle}</h1>
        <p className="max-w-3xl text-body text-text-muted">{messages.meta.statesDescription}</p>
      </header>

      <Section id="state-patterns" title={messages.foundation.sections.states}>
        <PageGrid className="md:grid-cols-2">
          <LoadingState title={s.loading.title} description={s.loading.description} />
          <EmptyState
            title={s.empty.title}
            description={s.empty.description}
            icon={<AlertIcon className="size-8" />}
          />
          <EmptyState
            title={s.noResults.title}
            description={s.noResults.description}
            action={
              <Button variant="outline" size="sm">
                {messages.actions.refresh}
              </Button>
            }
          />
          <EmptyState
            title={s.error.title}
            description={s.error.description}
            icon={<AlertIcon className="size-8 text-error" />}
            action={
              <Button size="sm" variant="primary">
                {messages.actions.retry}
              </Button>
            }
          />
          <EmptyState title={s.success.title} description={s.success.description} />
          <EmptyState
            title={s.offline.title}
            description={s.offline.description}
            action={
              <Button size="sm" variant="secondary">
                {messages.actions.refresh}
              </Button>
            }
          />
          <EmptyState
            title={s.permissionDenied.title}
            description={s.permissionDenied.description}
          />
          <EmptyState title={s.maintained.title} description={s.maintained.description} />
        </PageGrid>
      </Section>

      <Section id="validation" title={s.validation.title} description={s.validation.description}>
        <PageGrid className="md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>{messages.table.loading}</CardTitle>
              <CardDescription>{messages.a11y.loadingSpinner}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-4 w-2/3" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex flex-wrap items-center gap-2">
              <StatusChip label={s.loading.title} tone="progress" />
              <StatusChip label={s.success.title} tone="success" />
              <StatusChip label={s.error.title} tone="error" />
              <StatusChip label={s.offline.title} tone="warning" />
              <StatusChip label={messages.table.empty} tone="pending" />
            </CardContent>
          </Card>
        </PageGrid>
      </Section>
    </Container>
  );
}
