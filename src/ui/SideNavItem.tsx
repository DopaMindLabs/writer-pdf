import { clsx } from 'clsx';
import type { LucideIcon } from 'lucide-react';

export interface SideNavItemProps {
  icon: LucideIcon;
  label: string;
  count?: number;
  current: boolean;
  onSelect: () => void;
}

export const SideNavItem = ({ icon: Icon, label, count, current, onSelect }: SideNavItemProps) => (
  <button
    type="button"
    aria-current={current ? 'page' : undefined}
    className={clsx(
      'flex w-full cursor-pointer items-center gap-2.5 px-5 py-1.5 text-left text-[13px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink',
      current
        ? 'bg-paper font-medium text-ink shadow-[inset_1px_0_var(--ink)]'
        : 'text-ink-2 hover:text-ink',
    )}
    onClick={onSelect}
  >
    <Icon aria-hidden="true" size={14} strokeWidth={1.5} className="shrink-0" />
    <span className="min-w-0 flex-1 truncate">{label}</span>
    {count === undefined ? null : <span className="text-xs font-normal text-ink-3">{count}</span>}
  </button>
);
