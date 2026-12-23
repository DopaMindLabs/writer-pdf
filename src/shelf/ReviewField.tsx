export const ReviewField = ({
  label,
  value,
  change,
}: {
  readonly label: string;
  readonly value: string;
  readonly change: (s: string) => void;
}) => (
  <label>
    {label}
    <input
      value={value}
      onChange={(e) => {
        change(e.target.value);
      }}
    />
  </label>
);
