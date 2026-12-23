import { createStore, get, keys, getMany, update } from 'idb-keyval';
import type { Book } from './book.types';

export const library = createStore('writer-pdf-library', 'books');
export const fileKey = (id: string) => 'file/' + id;
export const readBook = (id: string) => get<Book>(id, library);
export const listBooks = async () => {
  const ids = (await keys<string>(library)).filter((k) => !k.startsWith('file/'));
  const all = await getMany<Book>(ids, library);
  return all.filter((b): b is Book => !!b).sort((a, b) => b.last - a.last);
};
const listeners = new EventTarget();
const channel = typeof BroadcastChannel === 'undefined' ? undefined : new BroadcastChannel('writer-pdf-library');
const notify = () => {
  listeners.dispatchEvent(new Event('change'));
};
channel?.addEventListener('message', notify);
export const reload = () => {
  notify();
  channel?.postMessage('change');
};
export const subscribe = (listener: () => void) => {
  listeners.addEventListener('change', listener);
  return () => {
    listeners.removeEventListener('change', listener);
  };
};
export const editBook = async (id: string, change: (book: Book) => Book) => {
  await update<Book>(
    id,
    (previous) => {
      if (!previous) throw new Error('Paper unavailable');
      return change(previous);
    },
    library,
  );
  reload();
};
