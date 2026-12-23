import type { Preferences } from '@/settings/preferences';
import type { Props } from './settings/screen.types';
import { useState } from 'react';
import { type SettingsSection, SETTINGS_SECTIONS } from '@/settings/settingsSections';
import { ReadingSettings } from '@/settings/ReadingSettings';
import { AppearanceSettings } from '@/settings/AppearanceSettings';
import { HighlightSettings } from '@/settings/HighlightSettings';
import { FocusSettings } from '@/settings/FocusSettings';
import { CitationSettings } from '@/settings/CitationSettings';
import { PenSettings } from '@/settings/PenSettings';
import { ButtonSettings } from '@/settings/ButtonSettings';
import { StorageSettings } from './settings/StorageSettings';
import { ShortcutSettings } from '@/settings/ShortcutSettings';
import { ZoteroSettings } from '@dopamindlabs/writer-pdf/zotero-ui';
import { controller } from './library';
import { SettingsSide } from '@/settings/SettingsSide';

const endpoint = String(import.meta.env.VITE_ZOTERO_BROKER ?? location.origin + '/api/zotero');

const keys = (action: string, prefs: Preferences) => {
  const input = window.prompt('Shortcut for ' + action + ' (e.g. ⌘ F)');
  if (!input?.trim()) return prefs.shortcuts;
  return prefs.shortcuts.map((column) =>
    column.map((group) => ({
      ...group,
      shortcuts: group.shortcuts.map((s) =>
        s.action === action ? { action, keys: input.trim().toUpperCase().split(/\s+/) } : s,
      ),
    })),
  );
};

export const Settings = (props: Props) => {
  const { prefs, setPrefs, back } = props;
  const [current, select] = useState<SettingsSection>('reading');
  const [query, search] = useState('');
  const bind = <K extends keyof Preferences>(k: K) => ({
    value: prefs[k],
    onChange: (value: Preferences[K]) => {
      setPrefs({ ...prefs, [k]: value });
    },
  });
  const content = {
    reading: <ReadingSettings {...bind('reading')} />,
    appearance: <AppearanceSettings {...bind('appearance')} />,
    highlights: <HighlightSettings {...bind('highlights')} />,
    focus: <FocusSettings {...bind('focus')} />,
    citations: <CitationSettings {...bind('citations')} />,
    pen: <PenSettings {...bind('pen')} />,
    buttons: <ButtonSettings {...bind('buttons')} />,
    library: <StorageSettings {...props} />,
    shortcuts: (
      <ShortcutSettings
        columns={prefs.shortcuts}
        onEdit={(action) => {
          setPrefs({ ...prefs, shortcuts: keys(action, prefs) });
        }}
      />
    ),
    zotero: <ZoteroSettings controller={controller} endpoint={endpoint} />,
  };
  return (
    <div className="shell">
      <SettingsSide {...{ current, query }} version="0.1.1" onBack={back} onSearch={search} onSelect={select} />
      <main className="flex-1 overflow-y-auto p-8">
        <div className="mx-auto max-w-3xl space-y-6">
          <h1 className="font-serif text-3xl">{SETTINGS_SECTIONS.flat().find((e) => e.id === current)?.name}</h1>
          {content[current]}
        </div>
      </main>
    </div>
  );
};
