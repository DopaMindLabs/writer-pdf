import { useId } from 'react';
import { cn } from '@dopamindlabs/writer-ui/cn';
import { Label } from '@dopamindlabs/writer-ui/Label';
import { TextArea } from '@dopamindlabs/writer-ui/TextArea';
import { TextField } from '@dopamindlabs/writer-ui/TextField';

interface Props {
  readonly label: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
  /** Room for more than one line. */
  readonly long?: boolean;
  readonly className?: string;
}

export const Field = ({ label, value, onChange, long, className }: Props) => {
  const id = useId();
  return (
    <div className={cn('min-w-0', className)}>
      <Label htmlFor={id} tone="ink3" weight="regular" className="block text-caption">
        {label}
      </Label>
      {long ? (
        <TextArea
          id={id}
          rows={3}
          value={value}
          className="mt-1 text-field"
          onChange={(event) => {
            onChange(event.target.value);
          }}
        />
      ) : (
        <TextField
          id={id}
          autoComplete="off"
          value={value}
          className="h-8 pointer-coarse:h-11"
          onChange={(event) => {
            onChange(event.target.value);
          }}
        />
      )}
    </div>
  );
};
