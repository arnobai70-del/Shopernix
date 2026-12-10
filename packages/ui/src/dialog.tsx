'use client';

import { useCallback, useEffect, useRef, type HTMLAttributes, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cn } from './lib/cn';
import { IconButton } from './button';
import { CloseIcon } from './icons';

export type DialogProps = HTMLAttributes<HTMLDivElement> & {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  /** Screen-reader label for the close button. */
  closeLabel: string;
  size?: 'sm' | 'md' | 'lg';
  footer?: ReactNode;
};

const sizeClasses = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
} as const;

/**
 * Desktop dialog / mobile sheet (DESIGN_SYSTEM §5).
 * Focus is trapped with Tab cycling; Escape closes; backdrop click closes.
 */
export function Dialog({
  open,
  onClose,
  title,
  description,
  closeLabel,
  size = 'md',
  footer,
  className,
  children,
  ...rest
}: DialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;

      const panel = panelRef.current;
      if (!panel) return;

      const focusables = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;

      const first = focusables[0] as HTMLElement;
      const last = focusables[focusables.length - 1] as HTMLElement;
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    },
    [onClose],
  );

  useEffect(() => {
    if (!open) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    document.addEventListener('keydown', handleKeyDown, true);
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    const frame = window.requestAnimationFrame(() => {
      panelRef.current?.focus();
    });

    return () => {
      document.removeEventListener('keydown', handleKeyDown, true);
      document.body.style.overflow = overflow;
      window.cancelAnimationFrame(frame);
      previouslyFocused.current?.focus?.();
    };
  }, [open, handleKeyDown]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <div
        className="absolute inset-0 bg-primary/40 backdrop-blur-[2px]"
        aria-hidden="true"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        aria-describedby={description ? 'dialog-description' : undefined}
        tabIndex={-1}
        className={cn(
          'relative z-10 w-full rounded-t-sheet border border-border bg-surface shadow-raised outline-none',
          'max-h-[90dvh] overflow-y-auto sm:rounded-sheet',
          sizeClasses[size],
          className,
        )}
        {...rest}
      >
        <div className="flex items-start justify-between gap-3 p-5 pb-0 sm:p-6 sm:pb-0">
          <div>
            <h2 id="dialog-title" className="text-h2 text-text">
              {title}
            </h2>
            {description ? (
              <p id="dialog-description" className="mt-1 text-label text-text-muted">
                {description}
              </p>
            ) : null}
          </div>
          <IconButton label={closeLabel} icon={<CloseIcon />} onClick={onClose} size="sm" />
        </div>
        <div className="p-5 sm:p-6">{children}</div>
        {footer ? (
          <div className="flex flex-wrap justify-end gap-3 border-t border-border p-5 sm:p-6">
            {footer}
          </div>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}
