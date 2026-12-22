import { Switch, type SwitchProps } from '@/ui/Switch';
import { SettingRow } from './SettingRow';

export const SwitchRow = (props: SwitchProps) => (
  <SettingRow label={props.label}>
    <Switch {...props} />
  </SettingRow>
);
