import { ButtonBase } from '@dopamindlabs/writer-ui/ButtonBase';
import { Icon, type IconSource } from '@dopamindlabs/writer-ui';
import { cn } from '@dopamindlabs/writer-ui/cn';

export interface SideNavItemProps {
  icon: IconSource;
  label: string;
  count?: number;
  current: boolean;
  onSelect: () => void;
}

export const SideNavItem = ({ icon, label, count, current, onSelect }: SideNavItemProps) => (
  <ButtonBase
    aria-current={current ? 'page' : undefined}
    className={cn(
      'flex w-full cursor-pointer items-center gap-2.5 px-5 py-1.5 text-left text-control focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink',
      current
        ? 'bg-paper font-medium text-ink shadow-[inset_1px_0_var(--ink)]'
        : 'text-ink-2 hover:text-ink',
    )}
    onClick={onSelect}
  >
    <Icon icon={icon} size={14} strokeWidth={1.5} className="shrink-0" />
    <span className="min-w-0 flex-1 truncate">{label}</span>
    {count === undefined ? null : (
      <span className="text-caption font-normal text-ink-3">{count}</span>
    )}
  </ButtonBase>
);
