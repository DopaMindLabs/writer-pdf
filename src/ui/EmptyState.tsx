import type { ReactNode } from 'react';
import { cn } from '@dopamindlabs/writer-ui/cn';

export interface EmptyStateProps {
  title: string;
  picture?: ReactNode;
  /** At most two buttons. */
  actions?: ReactNode;
  /** `ready` shows that files can be dropped, `over` that they are above the page now. */
  drop?: 'none' | 'ready' | 'over';
}

export const EmptyState = ({ title, picture, actions, drop = 'none' }: EmptyStateProps) => (
  <div
    className={cn(
      'flex min-h-96 flex-1 flex-col items-center justify-center p-6 text-center',
      drop === 'ready' && 'border border-dashed border-ink-3',
      drop === 'over' && 'border-2 border-dashed border-ink',
    )}
  >
    {picture}
    <h1 className="mt-7 font-serif text-[26px] leading-9 text-ink">{title}</h1>
    {actions ? <div className="mt-5 flex flex-wrap justify-center gap-2.5">{actions}</div> : null}
  </div>
);
