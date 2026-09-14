import type { ReactNode } from 'react';

import { cn } from './cn.js';


export interface EmptyStateProps {
  /** What is not here. A statement of fact, not an apology. */
  title: string;
  /** Optional: what the reader can do about it. */
  description?: string;
  action?: ReactNode;
  icon?: ReactNode;
  className?: string;
}

/**
 * Empty states are part of a feature, not an afterthought. A screen that renders
 * nothing when there is nothing is how a tool comes to feel unfinished.
 *
 * Write "No organizers waiting for review", not "Nothing here yet!".
 */
export function EmptyState({ title, description, action, icon, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-3 px-6 py-12 text-center',
        className,
      )}
      role="status"
    >
      {icon ? <div className="text-[var(--eventis-text-muted)]">{icon}</div> : null}
      <p className="text-[var(--eventis-text-primary)] font-medium">{title}</p>
      {description ? (
        <p className="max-w-prose text-sm text-[var(--eventis-text-secondary)]">{description}</p>
      ) : null}
      {action}
    </div>
  );
}
