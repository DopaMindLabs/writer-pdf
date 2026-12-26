import type { IconName } from '@dopamindlabs/writer-ui/icon';

export type SettingsSection =
  | 'reading'
  | 'highlights'
  | 'focus'
  | 'citations'
  | 'appearance'
  | 'pen'
  | 'buttons'
  | 'shortcuts'
  | 'zotero'
  | 'library';

export interface SettingsEntry {
  id: SettingsSection;
  name: string;
  icon: IconName;
}

/** A gap separates one group from the next. */
export const SETTINGS_SECTIONS: readonly (readonly SettingsEntry[])[] = [
  [
    { id: 'reading', name: 'Reading', icon: 'readingLook' },
    { id: 'highlights', name: 'Highlights', icon: 'highlight' },
    { id: 'focus', name: 'Focus', icon: 'focus' },
    { id: 'citations', name: 'Citations', icon: 'cite' },
  ],
  [
    { id: 'appearance', name: 'Appearance', icon: 'appearance' },
    { id: 'pen', name: 'Pen and touch', icon: 'pen' },
    { id: 'buttons', name: 'Buttons', icon: 'toolbar' },
    { id: 'shortcuts', name: 'Shortcuts', icon: 'shortcuts' },
  ],
  [
    { id: 'zotero', name: 'Zotero', icon: 'zotero' },
    { id: 'library', name: 'Library and backup', icon: 'library' },
  ],
];
