import Link from 'next/link';
import { Container } from '@shopernix/ui';

/** Unknown locale or unknown route — rendered inside the locale shell, so <html lang> is correct. */
export default function LocaleNotFound() {
  return (
    <Container
      as="main"
      className="flex flex-col items-center justify-center gap-4 py-20 text-center"
    >
      <p className="text-label font-medium tracking-wide text-accent">404</p>
      <h1 className="text-h1 text-text">পাতাটি পাওয়া যায়নি</h1>
      <p className="max-w-md text-body text-text-muted">
        আপনি যে পাতাটি খুঁজছেন সেটি নেই বা সরিয়ে ফেলা হয়েছে। নিচের লিংক থেকে হোম পেজে ফিরে যান।
      </p>
      <Link
        href="/bn"
        className="inline-flex min-h-11 items-center justify-center rounded-control bg-primary px-4 text-body font-medium text-surface transition-colors hover:bg-primary-hover"
      >
        হোমে ফিরে যান
      </Link>
    </Container>
  );
}
