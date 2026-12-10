'use client';

import { useCallback, useEffect, useSyncExternalStore, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cn } from './lib/cn';
import { IconButton } from './button';
import { AlertIcon, CheckIcon, CloseIcon, InfoIcon } from './icons';

export type ToastTone = 'success' | 'error' | 'warning' | 'info';

const toneStyles: Record<ToastTone, string> = {
  success: 'border-success/40 bg-surface text-success',
  error: 'border-error/40 bg-surface text-error',
  warning: 'border-warning/40 bg-surface text-warning',
  info: 'border-accent/40 bg-surface text-accent',
};

const toneIcons: Record<ToastTone, ReactNode> = {
  success: <CheckIcon className="size-5" />,
  error: <AlertIcon className="size-5" />,
  warning: <AlertIcon className="size-5" />,
  info: <InfoIcon className="size-5" />,
};

export type ToastInput = {
  id: string;
  title: string;
  description?: string;
  tone?: ToastTone;
};

export type ToastViewportProps = {
  toasts: ToastInput[];
  onDismiss: (id: string) => void;
  closeLabel: string;
  regionLabel: string;
  /** Auto-dismiss window in ms (default 6000). */
  duration?: number;
};

/** True only after hydration — the portal must not run during SSR. */
const emptySubscribe = () => () => {};
const useIsClient = () =>
  useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

/** Renders a stack of transient toasts in a polite live region (never assertive — WCAG 2.1 AA). */
export function ToastViewport({
  toasts,
  onDismiss,
  closeLabel,
  regionLabel,
  duration = 6000,
}: ToastViewportProps) {
  const isClient = useIsClient();

  if (!isClient) return null;

  return createPortal(
    <div
      role="region"
      aria-label={regionLabel}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex flex-col items-center gap-2 p-4 sm:items-end"
    >
      <div aria-live="polite" aria-atomic="false" className="flex w-full max-w-sm flex-col gap-2">
        {toasts.map((toast) => (
          <ToastItem
            key={toast.id}
            toast={toast}
            onDismiss={onDismiss}
            closeLabel={closeLabel}
            duration={duration}
          />
        ))}
      </div>
    </div>,
    document.body,
  );
}

function ToastItem({
  toast,
  onDismiss,
  closeLabel,
  duration,
}: {
  toast: ToastInput;
  onDismiss: (id: string) => void;
  closeLabel: string;
  duration: number;
}) {
  const dismiss = useCallback(() => onDismiss(toast.id), [onDismiss, toast.id]);

  useEffect(() => {
    const timer = window.setTimeout(dismiss, duration);
    return () => window.clearTimeout(timer);
  }, [dismiss, duration]);

  return (
    <div
      role="status"
      className={cn(
        'pointer-events-auto flex w-full items-start gap-3 rounded-card border p-4 shadow-raised',
        toneStyles[toast.tone ?? 'info'],
      )}
    >
      <span aria-hidden="true">{toneIcons[toast.tone ?? 'info']}</span>
      <div className="min-w-0 flex-1">
        <p className="text-label font-medium text-text">{toast.title}</p>
        {toast.description ? (
          <p className="mt-0.5 text-label text-text-muted">{toast.description}</p>
        ) : null}
      </div>
      <IconButton
        label={closeLabel}
        icon={<CloseIcon />}
        onClick={dismiss}
        size="sm"
        variant="ghost"
      />
    </div>
  );
}
