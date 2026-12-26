import { Icon, type IconName } from '@dopamindlabs/writer-ui/icon';
import { DragHandle } from '@/ui/DragHandle';
import { SwitchRow } from '@dopamindlabs/writer-ui/SwitchRow';
import { moveItem } from './moveItem';

export interface ButtonChoice {
  id: string;
  name: string;
  icon: IconName;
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
    {buttons.map(({ id, name, icon, shown }, index) => (
      <li
        key={id}
        className="flex h-11 items-center gap-3.5 border-b border-rule-s text-field last:border-b-0 [--control:2.75rem] [&_button]:last:text-ink"
      >
        <DragHandle
          name={name}
          onMove={(step) => {
            onChange(moveItem(buttons, index, step));
          }}
        />
        <Icon icon={icon} size={16} strokeWidth={1.5} className="shrink-0 text-ink-3" />
        <SwitchRow
          label={name}
          aria-label={`Show ${name}`}
          checked={shown}
          onChange={(next) => {
            onChange(buttons.map((item) => (item.id === id ? { ...item, shown: next } : item)));
          }}
        />
      </li>
    ))}
  </ul>
);
