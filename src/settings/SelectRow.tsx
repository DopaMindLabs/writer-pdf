import { SelectField, type SelectFieldProps } from '@/ui/SelectField';
import { SettingRow } from './SettingRow';

export const SelectRow = <Value extends string>(props: SelectFieldProps<Value>) => (
  <SettingRow label={props.label}>
    <SelectField {...props} />
  </SettingRow>
);
