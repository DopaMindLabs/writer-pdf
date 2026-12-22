import { useId } from 'react';

export interface TextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export const TextField = ({ label, value, onChange }: TextFieldProps) => {
  const id = useId();
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block text-xs text-ink-3">
        {label}
      </label>
      <input
        id={id}
        value={value}
        className="h-8 w-full border-b border-rule bg-transparent text-sm text-ink outline-none focus-visible:border-ink"
        onChange={(event) => {
          onChange(event.target.value);
        }}
      />
    </div>
  );
};
