import type { ReactNode } from 'react';

import { cn } from './cn.js';


export interface ErrorStateProps {
  /** What failed. Specific. "Payout to Kigali Jazz failed", not "Something went wrong". */
  title: string;
  /** What the reader should do next. */
  description?: string;
  /** Shown in small monospace so support can quote it. Always include it if you have one. */
  requestId?: string;
  action?: ReactNode;
  className?: string;
}

/**
 * Errors say what failed and what to do next. They do not apologize and they are
 * never vague. If you cannot say what the reader should do, say who to contact.
 */
export function ErrorState({ title, description, requestId, action, className }: ErrorStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-start gap-2 rounded-lg border border-[var(--eventis-danger-solid)] bg-[var(--eventis-danger-subtle)] p-4',
        className,
      )}
      role="alert"
    >
      <p className="font-medium text-[var(--eventis-danger-text)]">{title}</p>
      {description ? (
        <p className="text-sm text-[var(--eventis-text-secondary)]">{description}</p>
      ) : null}
      {action}
      {requestId ? (
        <p className="font-mono text-xs text-[var(--eventis-text-muted)]">Reference {requestId}</p>
      ) : null}
    </div>
  );
}
