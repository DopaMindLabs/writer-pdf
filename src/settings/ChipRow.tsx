import { ChipGroup, type ChipGroupProps } from '@/ui/ChipGroup';
import { SettingRow } from './SettingRow';

export const ChipRow = <Value extends string>(props: ChipGroupProps<Value>) => (
  <SettingRow label={props.label}>
    <ChipGroup {...props} />
  </SettingRow>
);
