import { setMany } from 'idb-keyval';
import { z } from 'zod';
import { backupBook } from './bookSchema';
import { readPdf } from './bookStore';
import { sniffPdfMagic } from '@dopamindlabs/writer-pdf/bytes';
import { fileKey, library, listBooks, reload, type Book } from './library';

export const download = (blob: Blob, name: string) => {
  const tag = document.createElement('a');
  tag.href = URL.createObjectURL(blob);
  tag.download = name.replace(/[\\/]/g, '-');
  tag.click();
  setTimeout(() => {
    URL.revokeObjectURL(tag.href);
  }, 60000);
};
const format = z.object({ format: z.literal('writer-pdf-1'), books: z.array(backupBook) });
export const backup = async () => {
  const { default: Zip } = await import('jszip');
  const zip = new Zip();
  const books = await listBooks();
  zip.file('library.json', JSON.stringify(format.parse({ format: 'writer-pdf-1', books })));
  for (const { paper } of books) {
    if (paper.source.kind !== 'local') continue;
    const file = await readPdf(paper.source.fileId);
    zip.file(paper.id + '.pdf', file);
  }
  return zip.generateAsync({ type: 'blob' });
};
export const saveBackup = async () => {
  const now = new Date();
  download(await backup(), 'Writer PDF ' + now.toISOString().slice(0, 10) + '.zip');
  localStorage.setItem('last-backup-ms', String(now.getTime()));
  localStorage.setItem('last-backup', now.toLocaleString());
  return now.toLocaleString();
};
export const restore = async (file: File) => {
  const { default: Zip } = await import('jszip');
  const zip = await Zip.loadAsync(file);
  const manifest = await zip.file('library.json')?.async('string');
  if (!manifest) throw new Error('Select a Writer PDF backup');
  const { books } = format.parse(JSON.parse(manifest));
  const entries: [string, Blob | Book][] = [];
  for (const b of books) {
    const original = b.paper.id;
    const paper = { ...b.paper, id: crypto.randomUUID(), scope: 'personal', source: { ...b.paper.source } };
    const { source } = paper;
    if (source.kind === 'local') {
      const pdf = await zip.file(original + '.pdf')?.async('blob');
      if (!pdf || !(await sniffPdfMagic(pdf))) throw new Error('Invalid PDF backup');
      source.fileId = crypto.randomUUID();
      entries.push([fileKey(source.fileId), pdf]);
    }
    entries.push([paper.id, { ...b, paper }]);
  }
  if ((await listBooks()).length) throw new Error('Restore into an empty library to avoid duplicates.');
  await setMany(entries, library);
  reload();
};
