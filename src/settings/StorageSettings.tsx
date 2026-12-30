import type { Props } from './screen.types';
import { useTask } from '@dopamindlabs/writer-pdf/zotero-ui';
import { FileInputTrigger } from '@dopamindlabs/writer-ui/FileInputTrigger';
import { useState } from 'react';
import { saveBackup, restore } from '@/backup';
import { marksFor, purge } from '@/library';
import { LibrarySettings } from '@/settings/LibrarySettings';

export const StorageSettings = ({ books, prefs, setPrefs }: Props) => {
  const { error, run } = useTask();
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
  };
  const clear = async () => {
    if (!window.confirm('Delete local PDFs and their notes permanently? Zotero papers keep archived research.')) return;
    for (const b of books) await purge(b);
  };
  return (
    <>
      <FileInputTrigger
        accept=".zip"
        onPick={(files) => {
          const file = files.at(0);
          if (file) run(() => restore(file));
        }}
      >
        {(onBringBack) => (
          <LibrarySettings
            value={prefs.library}
            onChange={(library) => {
              setPrefs({ ...prefs, library });
            }}
            facts={{ ...facts, onBringBack }}
            onDeleteAll={() => {
              run(clear);
            }}
          />
        )}
      </FileInputTrigger>
      {error && <p role="alert">{error}</p>}
    </>
  );
};
