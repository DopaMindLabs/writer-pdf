import {
  ALargeSmall,
  Link2,
  Focus,
  Highlighter,
  Keyboard,
  Library,
  PanelBottom,
  PenLine,
  Quote,
  SunMoon,
  type LucideIcon,
} from 'lucide-react';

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
  icon: LucideIcon;
}

/** A gap separates one group from the next. */
export const SETTINGS_SECTIONS: readonly (readonly SettingsEntry[])[] = [
  [
    { id: 'reading', name: 'Reading', icon: ALargeSmall },
    { id: 'highlights', name: 'Highlights', icon: Highlighter },
    { id: 'focus', name: 'Focus', icon: Focus },
    { id: 'citations', name: 'Citations', icon: Quote },
  ],
  [
    { id: 'appearance', name: 'Appearance', icon: SunMoon },
    { id: 'pen', name: 'Pen and touch', icon: PenLine },
    { id: 'buttons', name: 'Buttons', icon: PanelBottom },
    { id: 'shortcuts', name: 'Shortcuts', icon: Keyboard },
  ],
  [
    { id: 'zotero', name: 'Zotero', icon: Link2 },
    { id: 'library', name: 'Library and backup', icon: Library },
  ],
];
