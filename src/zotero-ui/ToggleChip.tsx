import { Chip } from '@dopamindlabs/writer-ui/Chip';

interface Props {
  readonly label: string;
  readonly on: boolean;
  readonly onPress: () => void;
}

export const ToggleChip = ({ label, on, onPress }: Props) => (
  <Chip
    active={on}
    className="h-7 cursor-pointer px-3 tracking-normal whitespace-nowrap pointer-coarse:h-11"
    onClick={onPress}
  >
    {label}
  </Chip>
);
