'use client';

import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { cn } from './lib/cn';
import { describedBy, FieldShell, useFieldIds } from './field';
import { Input, Select, Textarea } from './input';

type FieldExtras = {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  optionalText?: string;
  className?: string;
};

export type TextFieldProps = FieldExtras &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'className'> & { id?: string };

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, hint, error, required, optionalText, className, id: providedId, ...rest },
  ref,
) {
  const ids = useFieldIds(providedId);
  return (
    <FieldShell
      id={ids.id}
      label={label}
      hint={hint}
      error={error}
      required={required}
      optionalText={optionalText}
      className={className}
    >
      <Input
        ref={ref}
        id={ids.id}
        invalid={Boolean(error)}
        aria-describedby={describedBy(error, Boolean(hint), ids)}
        {...rest}
      />
    </FieldShell>
  );
});

export type TextAreaFieldProps = FieldExtras &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id' | 'className'> & { id?: string };

export const TextAreaField = forwardRef<HTMLTextAreaElement, TextAreaFieldProps>(
  function TextAreaField(
    { label, hint, error, required, optionalText, className, id: providedId, ...rest },
    ref,
  ) {
    const ids = useFieldIds(providedId);
    return (
      <FieldShell
        id={ids.id}
        label={label}
        hint={hint}
        error={error}
        required={required}
        optionalText={optionalText}
        className={className}
      >
        <Textarea
          ref={ref}
          id={ids.id}
          invalid={Boolean(error)}
          aria-describedby={describedBy(error, Boolean(hint), ids)}
          {...rest}
        />
      </FieldShell>
    );
  },
);

export type SelectFieldProps = FieldExtras &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id' | 'className'> & {
    id?: string;
    children: ReactNode;
  };

export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(function SelectField(
  { label, hint, error, required, optionalText, className, id: providedId, children, ...rest },
  ref,
) {
  const ids = useFieldIds(providedId);
  return (
    <FieldShell
      id={ids.id}
      label={label}
      hint={hint}
      error={error}
      required={required}
      optionalText={optionalText}
      className={className}
    >
      <Select
        ref={ref}
        id={ids.id}
        invalid={Boolean(error)}
        aria-describedby={describedBy(error, Boolean(hint), ids)}
        {...rest}
      >
        {children}
      </Select>
    </FieldShell>
  );
});

export type CheckboxFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'id'> & {
  id?: string;
  label: string;
  hint?: string;
  error?: string;
};

export const CheckboxField = forwardRef<HTMLInputElement, CheckboxFieldProps>(
  function CheckboxField({ label, hint, error, id: providedId, className, ...rest }, ref) {
    const ids = useFieldIds(providedId);
    return (
      <div className={cn('flex flex-col gap-1', className)}>
        <div className="flex items-start gap-2.5">
          <input
            ref={ref}
            id={ids.id}
            type="checkbox"
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy(error, Boolean(hint), ids)}
            className="mt-0.5 size-5 shrink-0 rounded-chip border-border text-accent accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            {...rest}
          />
          <label htmlFor={ids.id} className="text-body text-text">
            {label}
          </label>
        </div>
        {hint && !error ? <p className="ps-7 text-label text-text-muted">{hint}</p> : null}
        {error ? (
          <p className="ps-7 text-label text-error" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);

export type SwitchFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'id'> & {
  id?: string;
  label: string;
  hint?: string;
};

/** Toggle switch — role is a native checkbox so screen readers announce on/off correctly. */
export const SwitchField = forwardRef<HTMLInputElement, SwitchFieldProps>(function SwitchField(
  { label, hint, id: providedId, className, ...rest },
  ref,
) {
  const ids = useFieldIds(providedId);
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <label htmlFor={ids.id} className="flex cursor-pointer items-center gap-3">
        <span className="relative inline-flex">
          <input
            ref={ref}
            id={ids.id}
            type="checkbox"
            role="switch"
            className="peer sr-only"
            {...rest}
          />
          <span
            aria-hidden="true"
            className="h-6 w-11 rounded-full bg-border transition-colors peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-bg"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute start-0.5 top-0.5 size-5 rounded-full bg-surface shadow-soft transition-transform peer-checked:translate-x-5"
          />
        </span>
        <span className="text-body text-text">{label}</span>
      </label>
      {hint ? <p className="text-label text-text-muted">{hint}</p> : null}
    </div>
  );
});
