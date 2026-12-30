import { LabelledField } from '@/ui/LabelledField';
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
  <LabelledField label={label}>
    <TextField
      value={value}
      onChange={(e) => {
        change(e.target.value);
      }}
    />
  </LabelledField>
);
