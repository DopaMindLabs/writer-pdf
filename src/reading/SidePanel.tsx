import type { ReactNode } from 'react';
import { clsx } from 'clsx';
import { X } from 'lucide-react';
import { IconButton } from '@/ui/IconButton';

export interface SidePanelProps {
  title: string;
  side: 'left' | 'right';
  /** At most two buttons, shown before Close. */
  actions?: ReactNode;
  onClose: () => void;
  children: ReactNode;
}

export const SidePanel = ({ title, side, actions, onClose, children }: SidePanelProps) => (
  <aside
    aria-label={title}
    className={clsx(
      'flex h-full shrink-0 flex-col border-rule bg-paper',
      side === 'left' ? 'w-72 border-r' : 'w-82 border-l',
    )}
  >
    <div className="flex h-12 shrink-0 items-center gap-0.5 pr-2 pl-5">
      <h2 className="flex-1 font-serif text-[17px] text-ink">{title}</h2>
      {actions}
      <IconButton label="Close" icon={X} onClick={onClose} />
    </div>
    <div className="min-h-0 flex-1 overflow-y-auto pb-4">{children}</div>
  </aside>
);
