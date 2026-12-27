import { Label } from '@dopamindlabs/writer-ui/Label';
import { TextField } from '@dopamindlabs/writer-ui/TextField';

export const ReviewField = ({
  label,
  value,
  change,
}: {
  readonly label: string;
  readonly value: string;
  readonly change: (s: string) => void;
}) => (
  <Label weight="regular">
    {label}
    <TextField
      value={value}
      onChange={(e) => {
        change(e.target.value);
      }}
    />
  </Label>
);
