import type { Choice } from '@/ui/ui.types';
import { ChipRow } from './ChipRow';
import { SelectRow } from './SelectRow';
import { fieldSetter } from './fieldSetter';
import { SettingGroup } from './SettingGroup';
import type { AppearancePreferences, SectionProps } from './settings.types';
import { SwitchRow } from './SwitchRow';
import { ThemePicker } from './ThemePicker';

const SIZES: readonly Choice<AppearancePreferences['controlSize']>[] = [
  { value: 'small', label: 'Small' },
  { value: 'normal', label: 'Normal' },
  { value: 'large', label: 'Large' },
];
const LANGUAGES: readonly Choice<AppearancePreferences['language']>[] = [
  { value: 'en-GB', label: 'English (UK)' },
];

export const AppearanceSettings = ({ value, onChange }: SectionProps<AppearancePreferences>) => {
  const set = fieldSetter({ value, onChange });
  return (
    <>
      <SettingGroup title="Theme">
        <div className="border-b border-rule-s pt-1 pb-4.5">
          <ThemePicker value={value.theme} onChange={set('theme')} />
        </div>
        <SwitchRow
          label="Match this device"
          checked={value.matchDevice}
          onChange={set('matchDevice')}
        />
      </SettingGroup>
      <SettingGroup title="Comfort">
        <ChipRow
          label="Size of menus and buttons"
          choices={SIZES}
          value={value.controlSize}
          onChange={set('controlSize')}
        />
        <SwitchRow
          label="Less movement"
          checked={value.lessMovement}
          onChange={set('lessMovement')}
        />
        <SwitchRow
          label="Underline links"
          checked={value.underlineLinks}
          onChange={set('underlineLinks')}
        />
        <SwitchRow
          label="Bolder outline on the chosen button"
          checked={value.bolderOutline}
          onChange={set('bolderOutline')}
        />
      </SettingGroup>
      <SettingGroup title="Language">
        <SelectRow
          label="Language"
          choices={LANGUAGES}
          value={value.language}
          onChange={set('language')}
        />
      </SettingGroup>
    </>
  );
};
