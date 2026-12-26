import { Chip } from '@dopamindlabs/writer-ui/Chip';
import { cn } from '@dopamindlabs/writer-ui/cn';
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
      <Chip
        key={choice.value}
        active={choice.value === value}
        className={cn(
          'cursor-pointer px-3 tracking-normal whitespace-nowrap',
          size === 'touch' ? 'h-11 flex-1' : 'h-7',
          FOCUS_RING,
        )}
        onClick={() => {
          onChange(choice.value);
        }}
      >
        {choice.label}
      </Chip>
    ))}
  </div>
);
