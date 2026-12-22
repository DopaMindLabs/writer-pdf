import type { Choice } from '@/ui/ui.types';
import { ChipRow } from './ChipRow';
import { PAGE_MOVEMENT } from './pageMovement';
import { PageColourPicker } from './PageColourPicker';
import { SelectRow } from './SelectRow';
import { fieldSetter } from './fieldSetter';
import { SettingGroup } from './SettingGroup';
import type { ReadingPreferences, SectionProps } from './settings.types';
import { SwitchRow } from './SwitchRow';
import { TextOnlySettings } from './TextOnlySettings';

const ZOOM: readonly Choice<ReadingPreferences['zoom']>[] = [
  { value: 'width', label: 'Fit width' },
  { value: 'page', label: 'Fit page' },
  { value: 'actual', label: '100%' },
];
const START: readonly Choice<ReadingPreferences['startAt']>[] = [
  { value: 'last', label: 'Where I stopped' },
  { value: 'first', label: 'Page 1' },
];

export const ReadingSettings = ({ value, onChange }: SectionProps<ReadingPreferences>) => {
  const set = fieldSetter({ value, onChange });
  return (
    <>
      <SettingGroup title="Page colour">
        <div className="border-b border-rule-s pt-1 pb-4.5">
          <PageColourPicker value={value.pageColour} onChange={set('pageColour')} />
        </div>
      </SettingGroup>
      <SettingGroup title="Page">
        <ChipRow
          label="Move through pages by"
          choices={PAGE_MOVEMENT}
          value={value.movement}
          onChange={set('movement')}
        />
        <SelectRow label="Zoom" choices={ZOOM} value={value.zoom} onChange={set('zoom')} />
        <SwitchRow
          label="Trim wide margins"
          checked={value.trimMargins}
          onChange={set('trimMargins')}
        />
        <SwitchRow
          label="Show highlights"
          checked={value.showHighlights}
          onChange={set('showHighlights')}
        />
      </SettingGroup>
      <SettingGroup title="When a PDF opens">
        <ChipRow label="Start at" choices={START} value={value.startAt} onChange={set('startAt')} />
        <SwitchRow
          label="Show contents"
          checked={value.showContents}
          onChange={set('showContents')}
        />
      </SettingGroup>
      <TextOnlySettings value={value} onChange={onChange} />
    </>
  );
};
