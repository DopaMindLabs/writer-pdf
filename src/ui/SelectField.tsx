import { ChevronDown } from 'lucide-react';
import type { Choice } from './ui.types';

export interface SelectFieldProps<Value extends string> {
  label: string;
  choices: readonly Choice<Value>[];
  value: Value;
  onChange: (value: Value) => void;
}

export const SelectField = <Value extends string>({
  label,
  choices,
  value,
  onChange,
}: SelectFieldProps<Value>) => (
  <span className="relative inline-flex w-50 items-center">
    <select
      aria-label={label}
      value={value}
      className="h-8 w-full cursor-pointer appearance-none bg-paper pr-6 text-[13px] text-ink focus-visible:outline-2 focus-visible:outline-ink"
      onChange={(event) => {
        const next = choices.find((choice) => choice.value === event.target.value);
        if (next) onChange(next.value);
      }}
    >
      {choices.map((choice) => (
        <option key={choice.value} value={choice.value}>
          {choice.label}
        </option>
      ))}
    </select>
    <ChevronDown
      aria-hidden="true"
      size={14}
      strokeWidth={1.5}
      className="pointer-events-none absolute right-0 text-ink-3"
    />
  </span>
);
