import type { Choice } from '@/ui/ui.types';
import { ChipRow } from './ChipRow';
import { ColourList } from './ColourList';
import { fieldSetter } from './fieldSetter';
import { SettingGroup } from './SettingGroup';
import type { HighlightPreferences, SectionProps } from './settings.types';
import { SwitchRow } from './SwitchRow';

const PEN_MARKS: readonly Choice<HighlightPreferences['penMarks']>[] = [
  { value: 'show', label: 'Show' },
  { value: 'hide', label: 'Hide' },
];

export const HighlightSettings = ({ value, onChange }: SectionProps<HighlightPreferences>) => {
  const set = fieldSetter({ value, onChange });
  return (
    <>
      <SettingGroup title="Colours">
        <ColourList colours={value.colours} onChange={set('colours')} />
      </SettingGroup>
      <SettingGroup title="Marking">
        <SwitchRow
          label="Highlight as soon as text is chosen"
          checked={value.highlightAtOnce}
          onChange={set('highlightAtOnce')}
        />
        <SwitchRow
          label="Show marks at the page edge"
          checked={value.marksAtEdge}
          onChange={set('marksAtEdge')}
        />
        <ChipRow
          label="Pen marks"
          choices={PEN_MARKS}
          value={value.penMarks}
          onChange={set('penMarks')}
        />
      </SettingGroup>
    </>
  );
};
