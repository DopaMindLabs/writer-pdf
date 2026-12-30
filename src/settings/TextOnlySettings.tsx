import { TaperSlider } from '@/ui/TaperSlider';
import type { Choice } from '@/ui/ui.types';
import { ChipRow } from './ChipRow';
import { SelectRow } from './SelectRow';
import { fieldSetter } from './fieldSetter';
import { SettingGroup } from './SettingGroup';
import { SettingRow } from './SettingRow';
import type { ReadingPreferences, SectionProps } from './settings.types';

const FONTS: readonly Choice<ReadingPreferences['font']>[] = [
  { value: 'serif', label: 'Source Serif' },
  { value: 'sans', label: 'Geist' },
];
const SPACING: readonly Choice<ReadingPreferences['lineSpacing']>[] = [
  { value: 'normal', label: 'Normal' },
  { value: 'wide', label: 'Wide' },
  { value: 'wider', label: 'Wider' },
];

/** How words look once they are taken off the page. */
export const TextOnlySettings = ({ value, onChange }: SectionProps<ReadingPreferences>) => {
  const set = fieldSetter({ value, onChange });
  return (
    <SettingGroup title="Text only view">
      <SelectRow label="Font" choices={FONTS} value={value.font} onChange={set('font')} />
      <SettingRow label="Text size">
        <span className="flex items-center gap-3">
          <span className="text-caption text-ink-3">{value.textSize}</span>
          <TaperSlider
            label="Text size"
            min={12}
            max={24}
            value={value.textSize}
            onChange={set('textSize')}
          />
        </span>
      </SettingRow>
      <ChipRow
        label="Line spacing"
        choices={SPACING}
        value={value.lineSpacing}
        onChange={set('lineSpacing')}
      />
    </SettingGroup>
  );
};
