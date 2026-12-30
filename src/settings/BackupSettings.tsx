import { Button } from '@/ui/Button';
import type { Choice } from '@/ui/ui.types';
import { ChipRow } from './ChipRow';
import { fieldSetter } from './fieldSetter';
import { SettingGroup } from './SettingGroup';
import { SettingRow } from './SettingRow';
import type { LibraryPreferences, SectionProps } from './settings.types';

export interface BackupFacts {
  folder: string;
  lastBackup: string;
  onChangeFolder: () => void;
  onBackUp: () => void;
  onBringBack: () => void;
}

export interface BackupSettingsProps extends SectionProps<LibraryPreferences> {
  facts: BackupFacts;
}

const OFTEN: readonly Choice<LibraryPreferences['backup']>[] = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'off', label: 'Off' },
];

export const BackupSettings = ({ facts, value, onChange }: BackupSettingsProps) => {
  const set = fieldSetter({ value, onChange });
  return (
    <SettingGroup title="Backup">
      <SettingRow label="Save to">
        <span className="flex items-center gap-4 text-field text-ink-2">
          {facts.folder}
          <Button aria-label="Change backup folder" onClick={facts.onChangeFolder}>
            Change
          </Button>
        </span>
      </SettingRow>
      <ChipRow label="How often" choices={OFTEN} value={value.backup} onChange={set('backup')} />
      <SettingRow label="Last backup">
        <span className="flex items-center gap-4 text-field text-ink-2">
          {facts.lastBackup}
          <Button onClick={facts.onBackUp}>Back up now</Button>
        </span>
      </SettingRow>
      <SettingRow label="Bring back a backup">
        <Button onClick={facts.onBringBack}>Choose file</Button>
      </SettingRow>
    </SettingGroup>
  );
};
