import { createStore, get, setMany, delMany, keys, getMany, update } from 'idb-keyval';
import { createPaper, expireRemoval, paperSchema, restorePaper, type Paper } from '@dopamindlabs/writer-pdf/library';
import { ResearchController, fetchPdf, projectMarks, relinkResearch } from '@dopamindlabs/writer-pdf/zotero';
import { inspectPdf, type Inspection } from '@dopamindlabs/writer-pdf/inspection';
import { requestPassword } from './password';
import type { Shelf } from '@/shelf/shelves';

export interface Book {
  paper: Paper;
  page: number;
  last: number;
  shelf: Shelf;
  tags: string[];
  collection: string;
  bookmarks: number[];
  hash?: string;
  scan?: Inspection;
  privateNote: string;
}
export interface OpenBook {
  id: string;
  file: Blob;
  password?: string;
  scan: Inspection;
}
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
export const controller = new ResearchController({
  read: async (id) => (await readBook(id))?.paper,
  list: async () => (await listBooks()).map((b) => b.paper),
  write: (paper, expected) =>
    editBook(paper.id, (book) => {
      if (JSON.stringify(book.paper) !== JSON.stringify(expected)) throw new Error('Research changed. Retry.');
      return { ...book, paper: paperSchema.parse(paper) };
    }),
});
const emptyBook = (paper: Paper): Book => ({
  paper,
  page: 0,
  last: Date.now(),
  shelf: 'toRead',
  tags: [],
  collection: '',
  bookmarks: [],
  privateNote: '',
});
export const marksFor = (b: Book) => projectMarks(b.paper, b.scan?.frames ?? []);
const inspect = async (file: Blob) => {
  try {
    return { scan: await inspectPdf(file) };
  } catch (error) {
    if (!(error instanceof Error) || error.name !== 'PasswordException') throw error;
    const password = await requestPassword();
    if (!password) throw new Error('Password required', { cause: error });
    return { scan: await inspectPdf(file, password), password };
  }
};
export const prepareLocal = async (file: File, shelf: Shelf) => {
  const { scan, password } = await inspect(file);
  const bytes = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
  const hash = Array.from(new Uint8Array(bytes)).join('-');
  const fileId = crypto.randomUUID();
  const paper = createPaper({ title: file.name, scope: 'personal', source: { kind: 'local', fileId } });
  const book = { ...emptyBook(paper), hash, shelf, scan: password ? undefined : scan };
  return { book, fileId, opened: { id: paper.id, file, scan, password } };
};
export type Prepared = Awaited<ReturnType<typeof prepareLocal>>;
export const storeLocal = async (draft: Prepared) => {
  const { book, fileId, opened } = draft;
  const duplicate = (await listBooks()).find((b) => b.hash === book.hash);
  if (duplicate) {
    await editBook(duplicate.paper.id, (b) => ({ ...b, paper: restorePaper(b.paper) }));
    return { ...opened, id: duplicate.paper.id };
  }
  await setMany(
    [
      [book.paper.id, book],
      [fileKey(fileId), opened.file],
    ],
    library,
  );
  reload();
  return opened;
};
export const addRemote = async (paper: Paper) => {
  const source = paper.source;
  if (source.kind !== 'zotero' || paper.scope !== 'personal') throw new Error('Invalid link');
  const existing = (await listBooks()).find(
    ({ paper: p }) =>
      p.source.kind === 'zotero' &&
      p.source.account === source.account &&
      (p.source.attachmentKey === source.attachmentKey ||
        (p.source.referenceOnly && p.source.itemKey === source.itemKey)),
  );
  if (existing) {
    await controller.change(existing.paper.id, (state) => relinkResearch(state, paper));
  } else await setMany([[paper.id, emptyBook(paper)]], library);
  reload();
};
export const blobFor = async ({ source }: Paper) => {
  if (source.kind === 'local') {
    const file = await get<Blob>(fileKey(source.fileId), library);
    if (!file) throw new Error('Missing local file');
    return file;
  }
  const client = controller.session.current();
  if (!client) throw new Error('Connect Zotero to open this PDF.');
  return fetchPdf(client, source);
};
export const openBook = async (b: Book): Promise<OpenBook> => {
  const id = b.paper.id;
  const file = await blobFor(b.paper);
  const { scan, password } = b.scan ? { scan: b.scan, password: undefined } : await inspect(file);
  await editBook(id, (book) => ({
    ...book,
    scan: password ? undefined : scan,
    last: Date.now(),
    page: book.page || 1,
    shelf: book.shelf === 'toRead' ? 'reading' : book.shelf,
  }));
  return { id, file, scan, password };
};
export const changePaper = (id: string, fn: (p: Paper) => Paper) =>
  controller.change(id, (state) => ({ ...state, paper: fn(state.paper) }));
export const purge = async (b: Book) => {
  const { id, source } = b.paper;
  if (source.kind === 'local') await delMany([id, fileKey(source.fileId)], library);
  else await changePaper(id, (p) => ({ ...p, state: 'archived' }));
  reload();
};
export const cleanup = async (days: 7 | 30 | 90) => {
  for (const b of await listBooks()) {
    if (expireRemoval(b.paper, Date.now(), days) !== b.paper) await purge(b);
  }
};
