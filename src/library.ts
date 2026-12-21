import { createStore, get, setMany, delMany, keys, getMany, update } from 'idb-keyval';
import { countPdfPages, sniffPdfMagic } from '@dopamindlabs/writer-pdf/bytes';
import type { SelectionCapture } from '@dopamindlabs/writer-pdf/annotations';

export type Mark = SelectionCapture & { id: string };
export interface Book { id: string; name: string; pages: number; marks: Mark[] }
export interface OpenBook { book: Book; file: Blob }
const store = createStore('writer-pdf', 'library');
const dataKey = (id: string) => 'file/' + id;
export const listBooks = async () => {
  const ids = await keys<string>(store);
  const all = await getMany<Book>(
    ids.filter((id) => !id.startsWith('file/')),
    store,
  );
  return all.filter((value): value is Book => value !== undefined);
};
export const importBook = async (file: File): Promise<OpenBook> => {
  if (file.size > 100 * 1024 * 1024 || !(await sniffPdfMagic(file))) throw new Error('Invalid PDF');
  const pages = await countPdfPages(file);
  if (!pages) throw new Error('Empty PDF');
  const book = { id: crypto.randomUUID(), name: file.name, pages, marks: [] };
  await setMany(
    [
      [book.id, book],
      [dataKey(book.id), file],
    ],
    store,
  );
  return { book, file };
};
export const openBook = async (book: Book): Promise<OpenBook> => {
  const file = await get<Blob>(dataKey(book.id), store);
  if (!file) throw new Error('Missing PDF');
  return { book, file };
};
export const removeBook = (id: string) => {
  return delMany([id, dataKey(id)], store);
};
export const editMarks = async (id: string, edit: (marks: Mark[]) => Mark[]) => {
  let marks: Mark[] = [];
  await update<Book>(
    id,
    (book) => {
      if (!book) throw new Error('Missing PDF');
      marks = edit(book.marks);
      return { ...book, marks };
    },
    store,
  );
  return marks;
};
