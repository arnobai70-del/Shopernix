'use client';

import { useId, type ReactNode } from 'react';
import { cn } from './lib/cn';
import { AlertIcon } from './icons';

/** Shared visual language for text inputs, selects and textareas (DESIGN_SYSTEM §5). */
export function controlClasses(invalid = false, extra?: string): string {
  return cn(
    'w-full rounded-control border bg-surface px-3.5 text-body text-text placeholder:text-text-muted/80',
    'min-h-11 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
    'disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-text-muted',
    invalid
      ? 'border-error focus-visible:ring-error'
      : 'border-border focus-visible:ring-accent hover:border-text-muted/40',
    extra,
  );
}

export type FieldShellProps = {
  id: string;
  label: string;
  children: ReactNode;
  hint?: string | undefined;
  error?: string | undefined;
  required?: boolean;
  optionalText?: string;
  className?: string;
};

/**
 * Layout wrapper for any control: permanent visible label + hint + inline error.
 * Status is communicated with text and an icon, never colour alone (WCAG 2.1 AA).
 */
export function FieldShell({
  id,
  label,
  children,
  hint,
  error,
  required = false,
  optionalText,
  className,
}: FieldShellProps) {
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-label font-medium text-text">
        {label}
        {required ? (
          <span className="ms-1 text-error" aria-hidden="true">
            *
          </span>
        ) : null}
        {!required && optionalText ? (
          <span className="ms-1 text-label font-normal text-text-muted">({optionalText})</span>
        ) : null}
      </label>

      {children}

      {hint && !error ? (
        <p id={hintId} className="text-label text-text-muted">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p id={errorId} role="alert" className="flex items-center gap-1 text-label text-error">
          <AlertIcon className="size-4 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Per-field ids used for `aria-describedby` wiring. */
export function useFieldIds(providedId?: string) {
  const generated = useId();
  const id = providedId ?? generated;
  return { id, hintId: `${id}-hint`, errorId: `${id}-error` };
}

export function describedBy(
  error: string | undefined,
  hasHint: boolean,
  ids: { hintId: string; errorId: string },
): string | undefined {
  if (error) return ids.errorId;
  return hasHint ? ids.hintId : undefined;
}
