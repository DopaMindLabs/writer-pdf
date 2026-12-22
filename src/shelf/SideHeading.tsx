import type { LucideIcon } from 'lucide-react';
import { IconButton } from '@/ui/IconButton';

export interface SideHeadingProps {
  title: string;
  actionLabel: string;
  actionIcon: LucideIcon;
  onAction: () => void;
}

export const SideHeading = ({ title, actionLabel, actionIcon, onAction }: SideHeadingProps) => (
  <div className="flex items-center justify-between pt-4 pr-3 pb-1 pl-5">
    <h2 className="text-xs text-ink-3">{title}</h2>
    <IconButton label={actionLabel} icon={actionIcon} onClick={onAction} />
  </div>
);
