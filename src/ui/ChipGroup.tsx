import { clsx } from 'clsx';
import { FOCUS_RING } from './focusRing';
import type { Choice, ControlSize } from './ui.types';

export interface ChipGroupProps<Value extends string> {
  label: string;
  choices: readonly Choice<Value>[];
  value: Value;
  onChange: (value: Value) => void;
  size?: ControlSize;
}

/** One choice out of a few, all of them visible. */
export const ChipGroup = <Value extends string>({
  label,
  choices,
  value,
  onChange,
  size = 'compact',
}: ChipGroupProps<Value>) => (
  <div role="group" aria-label={label} className="flex flex-wrap gap-1.5">
    {choices.map((choice) => (
      <button
        key={choice.value}
        type="button"
        aria-pressed={choice.value === value}
        className={clsx(
          'cursor-pointer border px-3 text-xs whitespace-nowrap',
          size === 'touch' ? 'h-11 flex-1' : 'h-7',
          choice.value === value ? 'border-ink bg-ink text-paper' : 'border-rule bg-paper text-ink',
          FOCUS_RING,
        )}
        onClick={() => {
          onChange(choice.value);
        }}
      >
        {choice.label}
      </button>
    ))}
  </div>
);
