'use client';

import type { ReactNode } from 'react';
import { cn } from './lib/cn';
import { SpinnerIcon } from './icons';

/**
 * State-pattern primitives (D-09/Q3, DESIGN_SYSTEM §6).
 * Every list, form and data view must express one of these states.
 * Status is never communicated by colour alone (WCAG 2.1 AA).
 */

export type StateStrings = {
  loading: { title: string; description?: string };
  empty: { title: string; description?: string };
  noResults: { title: string; description?: string };
  error: { title: string; description?: string };
  success: { title: string; description?: string };
  offline: { title: string; description?: string };
  permissionDenied: { title: string; description?: string };
  retry: string;
  refresh: string;
};

export function LoadingState({
  title,
  description,
  label,
  className,
}: {
  title: string;
  description?: string;
  label?: string;
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex flex-col items-center justify-center gap-3 rounded-card border border-border bg-surface px-6 py-14 text-center',
        className,
      )}
    >
      <SpinnerIcon className="size-8 text-accent" />
      <h2 className="text-h2 text-text">{title}</h2>
      {description ? <p className="max-w-md text-body text-text-muted">{description}</p> : null}
      {label ? <span className="sr-only">{label}</span> : null}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
  icon,
  className,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-3 rounded-card border border-dashed border-border bg-surface px-6 py-14 text-center',
        className,
      )}
    >
      {icon ? (
        <span aria-hidden="true" className="text-text-muted">
          {icon}
        </span>
      ) : null}
      <h2 className="text-h2 text-text">{title}</h2>
      {description ? <p className="max-w-md text-body text-text-muted">{description}</p> : null}
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  );
}

/** Skeleton block used while real data loads (never flash empty markup). */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('animate-pulse rounded-control bg-surface-muted', className)}
    />
  );
}
