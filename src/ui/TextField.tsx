import { Label } from '@dopamindlabs/writer-ui/Label';
import { TextField as WriterTextField } from '@dopamindlabs/writer-ui/TextField';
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
      <Label htmlFor={id} tone="ink3" weight="regular" className="block text-caption">
        {label}
      </Label>
      <WriterTextField
        id={id}
        value={value}
        className="h-8"
        onChange={(event) => {
          onChange(event.target.value);
        }}
      />
    </div>
  );
};
