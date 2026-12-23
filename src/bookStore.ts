import { invariant } from '@/lib/invariant';
import { createStore, get, keys, getMany, update } from 'idb-keyval';
import { parseBook } from './bookSchema';
import type { Book } from './book.types';

export const library = createStore('writer-pdf-library', 'books');
export const fileKey = (id: string) => 'file/' + id;
export const readBook = async (id: string) => {
  const value = await get<unknown>(id, library);
  return value === undefined ? undefined : parseBook(id, value);
};
export const readPdf = async (id: string) => {
  const file = await get<unknown>(fileKey(id), library);
  invariant(file instanceof Blob, () => 'Missing local PDF');
  return file;
};
export const listBooks = async () => {
  const ids = (await keys(library)).filter((k): k is string => typeof k === 'string' && !k.startsWith('file/'));
  const all = await getMany<unknown>(ids, library);
  return all.flatMap((row, i) => (row === undefined ? [] : [parseBook(ids[i], row)])).sort((a, b) => b.last - a.last);
};
const notifications = () => {
  const listeners = new Set<() => void>();
  let channel: BroadcastChannel | undefined;
  const notify = () => {
    listeners.forEach((listener) => {
      listener();
    });
  };
  const reload = () => {
    notify();
    channel?.postMessage('change');
  };
  const subscribe = (listener: () => void) => {
    if (!channel && typeof BroadcastChannel !== 'undefined') {
      channel = new BroadcastChannel('writer-pdf-library');
      channel.onmessage = notify;
    }
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
      if (listeners.size) return;
      channel?.close();
      channel = undefined;
    };
  };
  return { reload, subscribe };
};
export const { reload, subscribe } = notifications();
export const editBook = async (id: string, change: (book: Book) => Book) => {
  await update<unknown>(
    id,
    (previous) => {
      if (previous === undefined) throw new Error('Paper unavailable');
      return change(parseBook(id, previous));
    },
    library,
  );
  reload();
};
