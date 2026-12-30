import type { ReactNode } from 'react';
import { cn } from '@dopamindlabs/writer-ui/cn';
import { CloseIcon } from '@dopamindlabs/writer-ui';
import { IconButton } from '@/ui/IconButton';

export interface SidePanelProps {
  title: string;
  side: 'left' | 'right';
  /** Replaces the visible title. */
  tabs?: ReactNode;
  /** At most two buttons, shown before Close. */
  actions?: ReactNode;
  onClose: () => void;
  children: ReactNode;
}

export const SidePanel = ({ title, tabs, side, actions, onClose, children }: SidePanelProps) => (
  <aside
    aria-label={title}
    className={cn(
      'flex h-full shrink-0 flex-col border-rule bg-paper',
      side === 'left' ? 'w-72 border-r' : 'w-82 border-l',
    )}
  >
    <div
      className={cn(
        'flex shrink-0 items-center gap-0.5 pl-5',
        tabs ? 'border-b border-rule pt-2 pr-1.5' : 'h-12 pr-2',
      )}
    >
      {tabs ?? <h2 className="flex-1 title-window text-ink">{title}</h2>}
      {actions}
      <IconButton label="Close" icon={CloseIcon} onClick={onClose} />
    </div>
    <div className="min-h-0 flex-1 overflow-y-auto pb-4">{children}</div>
  </aside>
);
