import { useRef, useState } from 'react';
import { ZoteroSettings, useTask } from '@dopamindlabs/writer-pdf/zotero-ui';
import { SettingsSide } from '@/settings/SettingsSide';
import { AppearanceSettings } from '@/settings/AppearanceSettings';
import { ButtonSettings } from '@/settings/ButtonSettings';
import { ReadingSettings } from '@/settings/ReadingSettings';
import { CitationSettings } from '@/settings/CitationSettings';
import { HighlightSettings } from '@/settings/HighlightSettings';
import { FocusSettings } from '@/settings/FocusSettings';
import { PenSettings } from '@/settings/PenSettings';
import { LibrarySettings } from '@/settings/LibrarySettings';
import { ShortcutSettings } from '@/settings/ShortcutSettings';
import { SETTINGS_SECTIONS, type SettingsSection } from '@/settings/settingsSections';
import type { Options, Preferences } from '@/settings/preferences';
import { controller, marksFor, purge, type Book } from './library';
import { saveBackup, restore } from './backup';

interface Props extends Options {
  books: Book[];
  back: () => void;
}
const endpoint = String(import.meta.env.VITE_ZOTERO_BROKER ?? location.origin + '/api/zotero');
const Storage = ({ books, prefs, setPrefs }: Props) => {
  const { error, run } = useTask();
  const input = useRef<HTMLInputElement>(null);
  const [last, save] = useState(localStorage.getItem('last-backup') ?? 'Never');
  const exportAll = async () => {
    save(await saveBackup());
  };
  const facts = {
    folder: 'Downloads',
    lastBackup: last,
    contents: String(books.length) + ' papers · ' + String(books.flatMap(marksFor).length) + ' marks',
    size: 'Local files and saved research',
    onChangeFolder: () => {
      window.alert('Choose the download folder in your browser or system settings.');
    },
    onBackUp: () => {
      run(exportAll);
    },
    onBringBack: () => {
      input.current?.click();
    },
  };
  const clear = async () => {
    if (!window.confirm('Delete local PDFs and their notes permanently? Zotero papers keep archived research.')) return;
    for (const b of books) await purge(b);
  };
  return (
    <>
      <input
        type="file"
        hidden
        ref={input}
        accept=".zip"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) run(() => restore(file));
          e.target.value = '';
        }}
      />
      <LibrarySettings
        value={prefs.library}
        onChange={(library) => {
          setPrefs({ ...prefs, library });
        }}
        facts={facts}
        onDeleteAll={() => {
          run(clear);
        }}
      />
      {error && <p role="alert">{error}</p>}
    </>
  );
};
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
    library: <Storage {...props} />,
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
