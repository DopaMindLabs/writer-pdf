import { useState } from 'react';
import { useTask, useConnection } from '@dopamindlabs/writer-pdf/zotero-ui';
import {
  prepareLocal,
  type Prepared,
  addRemote,
  controller,
  openBook,
  type Book,
  type OpenBook,
} from './library';
import type { Preferences } from './settings/preferences';

import { useBooks } from './useBooks';

const prepareFiles = (prefs: Preferences, review: (drafts: Prepared[]) => void) => {
  const local = async (list: File[]) => {
    const failures: string[] = [];
    const ready: Prepared[] = [];
    for (const file of list) {
      try {
        const draft = await prepareLocal(file, prefs.library.shelf);
        if (!ready.some((item) => item.book.hash === draft.book.hash)) ready.push(draft);
      } catch {
        failures.push(file.name);
      }
    }
    review(ready);
    if (failures.length) throw new Error('Could not open ' + failures.join(', ') + '. Choose a valid PDF up to 100 MB.');
  };
  return local;
};
export const useLibrary = (prefs: Preferences) => {
  const [current, show] = useState<OpenBook>();
  const [drafts, review] = useState<Prepared[]>([]);
  const [batch, queue] = useState<{ client: typeof client; files: File[] }>();
  const [details, inspect] = useState('');
  const { client } = useConnection(controller);
  const files = batch?.client === client ? (batch?.files ?? []) : [];
  const task = useTask();
  const { run } = task;
  const books = useBooks(prefs);
  const open = (b: Book) => {
    run(async () => {
      try {
        show(await openBook(b));
        inspect('');
      } catch (e) {
        inspect(b.paper.id);
        throw e;
      }
    });
  };
  const local = prepareFiles(prefs, review);
  const add = (list: File[]) => {
    if (client) queue({ files: list, client });
    else run(() => local(list));
  };
  const next = () => {
    queue({ client, files: files.slice(1) });
  };
  const choice =
    files.length && client
      ? {
          remaining: files.length,
          file: files[0],
          client,
          scope: 'personal',
          papers: books.map((b) => b.paper),
          cancel: next,
          onLink: async (p: Book['paper']) => {
            await addRemote(p);
            next();
          },
          onLocal: async () => {
            await local([files[0]]);
            next();
          },
        }
      : undefined;
  return { books, review, drafts, current, show, open, add, choice, client, details, inspect, ...task };
};
export type LibraryState = ReturnType<typeof useLibrary>;
