'use client';

import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from './lib/cn';

/**
 * Polymorphic surface. Props are typed against `HTMLElement` rather than `HTMLDivElement`
 * so the element can also be rendered as `article` / `section` / `li` on cards and list rows.
 */
export type CardProps = HTMLAttributes<HTMLElement> & {
  as?: 'div' | 'article' | 'section' | 'li';
  elevation?: 'flat' | 'soft' | 'raised';
};

export function Card({ as = 'div', elevation = 'soft', className, children, ...rest }: CardProps) {
  const Tag = as;
  return (
    <Tag
      className={cn(
        'rounded-card border border-border bg-surface',
        elevation === 'soft' && 'shadow-soft',
        elevation === 'raised' && 'shadow-raised',
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function CardHeader({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('flex items-start justify-between gap-3 p-5 pb-0', className)} {...rest}>
      {children}
    </div>
  );
}

export function CardTitle({ className, children, ...rest }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2 className={cn('text-h2 text-text', className)} {...rest}>
      {children}
    </h2>
  );
}

export function CardDescription({
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn('text-label text-text-muted', className)} {...rest}>
      {children}
    </p>
  );
}

export function CardContent({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('p-5', className)} {...rest}>
      {children}
    </div>
  );
}

export function CardFooter({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('flex flex-wrap items-center gap-3 border-t border-border p-5', className)}
      {...rest}
    >
      {children}
    </div>
  );
}

export type StatCardProps = {
  label: string;
  value: ReactNode;
  delta?: ReactNode;
  hint?: ReactNode;
  icon?: ReactNode;
  className?: string;
};

/** KPI stat card (MG/SE dashboards — 4 tracked metrics, KP-03). */
export function StatCard({ label, value, delta, hint, icon, className }: StatCardProps) {
  return (
    <Card className={cn('p-5', className)}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-label text-text-muted">{label}</p>
        {icon ? <span className="text-text-muted">{icon}</span> : null}
      </div>
      <p className="mt-2 text-h2 font-semibold text-text tabular-nums">{value}</p>
      {delta ? <div className="mt-1 text-label text-text-muted">{delta}</div> : null}
      {hint ? <div className="mt-2 text-label text-text-muted">{hint}</div> : null}
    </Card>
  );
}
