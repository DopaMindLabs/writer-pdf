import { clsx } from 'clsx';
import { FOCUS_RING } from './focusRing';

export interface SwitchProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export const Switch = ({ label, checked, onChange }: SwitchProps) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    className={clsx(
      'relative h-4 w-7 shrink-0 cursor-pointer rounded-full border before:absolute before:-inset-3.5',
      checked ? 'border-ink bg-ink' : 'border-ink-3 bg-paper',
      FOCUS_RING,
    )}
    onClick={() => {
      onChange(!checked);
    }}
  >
    <span
      aria-hidden="true"
      className={clsx(
        'absolute top-px size-3 rounded-full bg-paper',
        checked ? 'left-[13px]' : 'left-px ring-1 ring-ink-3',
      )}
    />
  </button>
);
