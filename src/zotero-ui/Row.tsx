import type { ReactNode } from 'react';
import { cn } from '@dopamindlabs/writer-ui/cn';

interface Props {
  readonly label: string;
  readonly note?: string;
  readonly value?: string;
  /** A button at the end of the row. */
  readonly children?: ReactNode;
}

export const Row = ({ label, note, value, children }: Props) => (
  <div className="flex min-h-13 flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-rule-s py-2 last:border-b-0">
    <div className="min-w-0">
      <p className={cn('text-field text-ink', note && 'font-medium')}>{label}</p>
      {note && <p className="text-caption text-ink-2">{note}</p>}
    </div>
    <div className="flex items-center gap-4">
      {value && <span className="text-control text-ink-2">{value}</span>}
      {children}
    </div>
  </div>
);
