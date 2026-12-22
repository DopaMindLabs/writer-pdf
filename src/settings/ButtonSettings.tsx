import type { Choice } from '@/ui/ui.types';
import { ButtonList, type ButtonChoice } from './ButtonList';
import { ChipRow } from './ChipRow';
import { fieldSetter } from './fieldSetter';
import { SettingGroup } from './SettingGroup';
import type { SectionProps } from './settings.types';

export interface ButtonPreferences {
  tools: readonly ButtonChoice[];
  topRight: readonly ButtonChoice[];
  toolsGo: 'left' | 'bottom' | 'right';
}

const PLACES: readonly Choice<ButtonPreferences['toolsGo']>[] = [
  { value: 'left', label: 'Left' },
  { value: 'bottom', label: 'Bottom' },
  { value: 'right', label: 'Right' },
];

export const ButtonSettings = ({ value, onChange }: SectionProps<ButtonPreferences>) => {
  const set = fieldSetter({ value, onChange });
  return (
    <>
      <SettingGroup title="Tools">
        <ButtonList label="Tools" buttons={value.tools} onChange={set('tools')} />
      </SettingGroup>
      <SettingGroup title="Top right">
        <ButtonList label="Top right" buttons={value.topRight} onChange={set('topRight')} />
      </SettingGroup>
      <SettingGroup title="Place">
        <ChipRow
          label="Tools go"
          choices={PLACES}
          value={value.toolsGo}
          onChange={set('toolsGo')}
        />
      </SettingGroup>
    </>
  );
};
