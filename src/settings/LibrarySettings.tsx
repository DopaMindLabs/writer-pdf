import { SHELVES } from '@/shelf/shelves';
import { Button } from '@/ui/Button';
import type { Choice } from '@/ui/ui.types';
import { BackupSettings, type BackupFacts } from './BackupSettings';
import { ChipRow } from './ChipRow';
import { SelectRow } from './SelectRow';
import { fieldSetter } from './fieldSetter';
import { SettingGroup } from './SettingGroup';
import { SettingRow } from './SettingRow';
import type { LibraryPreferences, SectionProps } from './settings.types';

export interface LibraryFacts extends BackupFacts {
  /** For example "12 PDFs and 64 highlights". */
  contents: string;
  size: string;
}

export interface LibrarySettingsProps extends SectionProps<LibraryPreferences> {
  facts: LibraryFacts;
  onDeleteAll: () => void;
}

const THEN: readonly Choice<LibraryPreferences['then']>[] = [
  { value: 'stay', label: 'Stay here' },
  { value: 'open', label: 'Open it' },
];
const KEEP: readonly Choice<LibraryPreferences['keepRemoved']>[] = [
  { value: '7', label: '7 days' },
  { value: '30', label: '30 days' },
  { value: '90', label: '90 days' },
];

export const LibrarySettings = ({ value, onChange, facts, onDeleteAll }: LibrarySettingsProps) => {
  const set = fieldSetter({ value, onChange });
  return (
    <>
      <SettingGroup title="Adding">
        <ChipRow
          label="Put new PDFs in"
          choices={SHELVES}
          value={value.shelf}
          onChange={set('shelf')}
        />
        <ChipRow label="Then" choices={THEN} value={value.then} onChange={set('then')} />
      </SettingGroup>
      <SettingGroup title="Removing">
        <SelectRow
          label="Keep removed PDFs for"
          choices={KEEP}
          value={value.keepRemoved}
          onChange={set('keepRemoved')}
        />
      </SettingGroup>
      <SettingGroup title="On this device">
        <SettingRow label={facts.contents}>
          <span className="text-field text-ink-2">{facts.size}</span>
        </SettingRow>
      </SettingGroup>
      <BackupSettings facts={facts} value={value} onChange={onChange} />
      <SettingGroup title="Start again">
        <SettingRow label="Delete every PDF and highlight">
          <Button onClick={onDeleteAll}>Delete all</Button>
        </SettingRow>
      </SettingGroup>
    </>
  );
};
