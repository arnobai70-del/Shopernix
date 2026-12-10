'use client';

import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from './lib/cn';
import { CheckIcon, ChevronRightIcon } from './icons';

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'error' | 'muted';

const toneClasses: Record<BadgeTone, string> = {
  neutral: 'border-border bg-surface text-text',
  accent: 'border-accent/30 bg-accent/10 text-accent',
  success: 'border-success/30 bg-success/10 text-success',
  warning: 'border-warning/30 bg-warning/10 text-warning',
  error: 'border-error/30 bg-error/10 text-error',
  muted: 'border-transparent bg-surface-muted text-text-muted',
};

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: BadgeTone;
  icon?: ReactNode;
};

export function Badge({ tone = 'neutral', icon, className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-chip border px-2.5 py-1 text-label font-medium',
        toneClasses[tone],
        className,
      )}
      {...rest}
    >
      {icon}
      {children}
    </span>
  );
}

/**
 * Order / escrow / payout / QA status chip.
 * Business invariants: escrow release only after buyer confirms delivery (BR-203),
 * payout 3–5 working days after successful delivery (BR-204), QA gate before a product goes live (KP-01).
 */
export type StatusTone = 'pending' | 'progress' | 'success' | 'warning' | 'error' | 'neutral';

const statusToneToBadge: Record<StatusTone, BadgeTone> = {
  pending: 'muted',
  progress: 'accent',
  success: 'success',
  warning: 'warning',
  error: 'error',
  neutral: 'neutral',
};

export type StatusChipProps = {
  /** Localized status label — never hardcode business wording here. */
  label: string;
  tone?: StatusTone;
  className?: string;
};

export function StatusChip({ label, tone = 'neutral', className }: StatusChipProps) {
  const icon =
    tone === 'success' ? (
      <CheckIcon className="size-3.5" />
    ) : tone === 'error' || tone === 'warning' ? (
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
    ) : (
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current opacity-70" />
    );

  return (
    <Badge tone={statusToneToBadge[tone]} icon={icon} className={className}>
      {label}
    </Badge>
  );
}

/** Verified Entrepreneur badge (BR-105, LM-20). */
export function VerifiedEntrepreneurBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-chip border border-success/30 bg-success/10 px-2.5 py-1 text-label font-medium text-success">
      <CheckIcon className="size-3.5" />
      {label}
    </span>
  );
}

export type BreadcrumbItem = { label: string; href?: string };

export function Breadcrumbs({
  items,
  label,
  className,
}: {
  items: BreadcrumbItem[];
  label: string;
  className?: string;
}) {
  return (
    <nav aria-label={label} className={cn('text-label text-text-muted', className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
              {item.href && !isLast ? (
                <a
                  href={item.href}
                  className="rounded-chip underline-offset-2 hover:text-text hover:underline"
                >
                  {item.label}
                </a>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={isLast ? 'text-text' : undefined}
                >
                  {item.label}
                </span>
              )}
              {!isLast ? <ChevronRightIcon className="size-3.5 opacity-60" /> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
