'use client';

import { cn } from './lib/cn';
import { CheckIcon } from './icons';

export type StepperStep = { id: string; label: string };

/**
 * 4-step checkout-style progress indicator (BY flow). Status must not rely on colour
 * alone: completed = check icon, current = "ধাপ X" text association.
 */
export function Stepper({
  steps,
  currentStep,
  className,
  ariaLabel,
}: {
  steps: StepperStep[];
  /** Zero-based index of the active step. */
  currentStep: number;
  className?: string;
  ariaLabel: string;
}) {
  return (
    <ol
      aria-label={ariaLabel}
      className={cn('flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-0', className)}
    >
      {steps.map((step, index) => {
        const isComplete = index < currentStep;
        const isCurrent = index === currentStep;
        const stepNumber = index + 1;

        return (
          <li key={step.id} className="flex min-w-0 flex-1 items-center gap-2 sm:gap-0">
            <span className="flex min-w-0 items-center gap-2">
              <span
                aria-hidden="true"
                className={cn(
                  'flex size-8 shrink-0 items-center justify-center rounded-full border text-label font-semibold',
                  isComplete && 'border-success bg-success text-surface',
                  isCurrent && 'border-accent bg-accent/10 text-accent',
                  !isComplete && !isCurrent && 'border-border bg-surface text-text-muted',
                )}
              >
                {isComplete ? <CheckIcon className="size-4" /> : stepNumber}
              </span>
              <span
                aria-current={isCurrent ? 'step' : undefined}
                className={cn(
                  'truncate text-label font-medium',
                  isCurrent ? 'text-text' : isComplete ? 'text-success' : 'text-text-muted',
                )}
              >
                {step.label}
              </span>
            </span>
            {index < steps.length - 1 ? (
              <span
                aria-hidden="true"
                className={cn(
                  'mx-3 hidden h-px min-w-6 flex-1 sm:block',
                  isComplete ? 'bg-success' : 'bg-border',
                )}
              />
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
