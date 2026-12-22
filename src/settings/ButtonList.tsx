import type { LucideIcon } from 'lucide-react';
import { DragHandle } from '@/ui/DragHandle';
import { Switch } from '@/ui/Switch';
import { moveItem } from './moveItem';

export interface ButtonChoice {
  id: string;
  name: string;
  icon: LucideIcon;
  shown: boolean;
}

export interface ButtonListProps {
  label: string;
  buttons: readonly ButtonChoice[];
  onChange: (buttons: readonly ButtonChoice[]) => void;
}

/** Choose which buttons show, and in which order. */
export const ButtonList = ({ label, buttons, onChange }: ButtonListProps) => (
  <ul aria-label={label}>
    {buttons.map(({ id, name, icon: Icon, shown }, index) => (
      <li
        key={id}
        className="flex h-11 items-center gap-3.5 border-b border-rule-s last:border-b-0"
      >
        <DragHandle
          name={name}
          onMove={(step) => {
            onChange(moveItem(buttons, index, step));
          }}
        />
        <Icon aria-hidden="true" size={16} strokeWidth={1.5} className="shrink-0 text-ink-3" />
        <span className="flex-1 text-sm text-ink">{name}</span>
        <Switch
          label={`Show ${name}`}
          checked={shown}
          onChange={(next) => {
            onChange(buttons.map((item) => (item.id === id ? { ...item, shown: next } : item)));
          }}
        />
      </li>
    ))}
  </ul>
);
