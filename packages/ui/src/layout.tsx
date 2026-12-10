import type { ReactNode } from 'react';
import { cn } from './lib/cn';

/** Container implementing the approved grid margins: 64 / 32 / 16 (DESIGN_SYSTEM §3). */
export function Container({
  className,
  children,
  as = 'div',
}: {
  className?: string;
  children: ReactNode;
  as?: 'div' | 'main' | 'section' | 'header' | 'footer';
}) {
  const Tag = as;
  return (
    <Tag className={cn('mx-auto w-full max-w-page px-4 md:px-8 lg:px-16', className)}>
      {children}
    </Tag>
  );
}

/** 4 / 8 / 12 column grid at mobile / tablet / desktop. */
export function PageGrid({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        'grid grid-cols-4 gap-3 md:grid-cols-8 md:gap-4 lg:grid-cols-12 lg:gap-6',
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Section({
  title,
  description,
  children,
  id,
  className,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  id?: string;
  className?: string;
}) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section aria-labelledby={headingId} className={cn('py-8 md:py-12', className)}>
      <div className="mb-4 flex flex-col gap-1">
        <h2 id={headingId} className="text-h1 text-text">
          {title}
        </h2>
        {description ? <p className="text-body text-text-muted">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}

/** Visually hidden until focused — the first tab stop must skip the navigation. */
export function SkipLink({
  children,
  href = '#main-content',
}: {
  children: ReactNode;
  href?: string;
}) {
  return (
    <a
      href={href}
      className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[70] focus:rounded-control focus:bg-primary focus:px-4 focus:py-2 focus:text-label focus:text-surface"
    >
      {children}
    </a>
  );
}
