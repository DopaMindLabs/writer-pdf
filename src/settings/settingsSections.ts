import {
  ALargeSmallIcon,
  FocusIcon,
  HighlighterIcon,
  KeyboardIcon,
  LibraryIcon,
  PanelBottomIcon,
  PenLineIcon,
  QuoteIcon,
  SquareLibraryIcon,
  SunMoonIcon,
  type IconSource,
} from '@dopamindlabs/writer-ui';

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
  icon: IconSource;
}

/** A gap separates one group from the next. */
export const SETTINGS_SECTIONS: readonly (readonly SettingsEntry[])[] = [
  [
    { id: 'reading', name: 'Reading', icon: ALargeSmallIcon },
    { id: 'highlights', name: 'Highlights', icon: HighlighterIcon },
    { id: 'focus', name: 'Focus', icon: FocusIcon },
    { id: 'citations', name: 'Citations', icon: QuoteIcon },
  ],
  [
    { id: 'appearance', name: 'Appearance', icon: SunMoonIcon },
    { id: 'pen', name: 'Pen and touch', icon: PenLineIcon },
    { id: 'buttons', name: 'Buttons', icon: PanelBottomIcon },
    { id: 'shortcuts', name: 'Shortcuts', icon: KeyboardIcon },
  ],
  [
    { id: 'zotero', name: 'Zotero', icon: SquareLibraryIcon },
    { id: 'library', name: 'Library and backup', icon: LibraryIcon },
  ],
];
