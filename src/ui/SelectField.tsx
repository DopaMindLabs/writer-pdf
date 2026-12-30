import { Select } from '@dopamindlabs/writer-ui/Select';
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
  <Select
    aria-label={label}
    value={value}
    options={choices}
    className="h-8 w-50 border-0 bg-paper focus-within:outline-2 focus-within:outline-ink [&_select]:cursor-pointer [&_select]:text-control [&_svg]:stroke-[1.5]"
    onChange={(event) => {
      const next = choices.find((choice) => choice.value === event.target.value);
      if (next) onChange(next.value);
    }}
  />
);
