'use client';

import type { HTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from 'react';
import { cn } from './lib/cn';

export function Table({ className, children, ...rest }: HTMLAttributes<HTMLTableElement>) {
  return (
    <div className="w-full overflow-x-auto rounded-card border border-border bg-surface shadow-soft">
      <table className={cn('w-full border-collapse text-left text-body', className)} {...rest}>
        {children}
      </table>
    </div>
  );
}

export function THead({ className, children, ...rest }: HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <thead className={cn('bg-surface-muted text-label text-text-muted', className)} {...rest}>
      {children}
    </thead>
  );
}

export function TBody({ className, children, ...rest }: HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <tbody className={cn('divide-y divide-border', className)} {...rest}>
      {children}
    </tbody>
  );
}

export function TR({ className, children, ...rest }: HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr className={cn('transition-colors hover:bg-surface-muted/60', className)} {...rest}>
      {children}
    </tr>
  );
}

export function TH({
  className,
  children,
  scope = 'col',
  ...rest
}: ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      scope={scope}
      className={cn('whitespace-nowrap px-4 py-3 font-medium', className)}
      {...rest}
    >
      {children}
    </th>
  );
}

export function TD({ className, children, ...rest }: TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td className={cn('px-4 py-3 align-middle text-text', className)} {...rest}>
      {children}
    </td>
  );
}

export type TablePaginationProps = {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  /** Localized strings. */
  label: string;
  previous: string;
  next: string;
  pageOf: (page: number, pageCount: number) => string;
  className?: string;
};

export function TablePagination({
  page,
  pageCount,
  onPageChange,
  label,
  previous,
  next,
  pageOf,
  className,
}: TablePaginationProps) {
  return (
    <nav
      aria-label={label}
      className={cn('flex items-center justify-between gap-3 p-3', className)}
    >
      <p className="text-label text-text-muted">{pageOf(page, pageCount)}</p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="inline-flex min-h-9 items-center gap-1 rounded-control border border-border px-3 text-label hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-50"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          {previous}
        </button>
        <button
          type="button"
          className="inline-flex min-h-9 items-center gap-1 rounded-control border border-border px-3 text-label hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-50"
          disabled={page >= pageCount}
          onClick={() => onPageChange(page + 1)}
        >
          {next}
        </button>
      </div>
    </nav>
  );
}
