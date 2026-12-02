import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  badge?: ReactNode;
  actions?: ReactNode;
  dotColor?: string;
  className?: string;
}

/**
 * Shared architectural page header used across all primary dashboard pages
 * (Overview, Integrations, Business Profile, AI Agents, Flows, Broadcasts, Pipelines).
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  badge,
  actions,
  dotColor = 'bg-[#2563EB]',
  className,
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        'flex flex-col gap-2.5 sm:gap-4 pb-1 lg:flex-row lg:items-end lg:justify-between',
        className,
      )}
    >
      <div className="min-w-0 space-y-1 sm:space-y-1.5">
        <div className="inline-flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.12em] uppercase text-muted-foreground">
          <span className={cn('size-1.5 shrink-0', dotColor)} aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-xl font-semibold tracking-tight text-foreground sm:text-[26px]">
            {title}
          </h1>
          {badge}
        </div>

        {description ? (
          <p className="max-w-[68ch] text-xs sm:text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>

      {actions ? (
        <div className="flex flex-wrap items-center gap-2 lg:shrink-0">{actions}</div>
      ) : null}
    </header>
  );
}
