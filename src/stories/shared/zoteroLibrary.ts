import { createPaper, type Item, type Paper } from '@dopamindlabs/writer-pdf/library';
import type { Client } from '@dopamindlabs/writer-pdf/zotero';

/** Invented papers, the same ones the screens show. */
const paper = (
  key: string,
  { title, date, people }: { title: string; date: string; people: string[] },
): Item => ({
  itemType: 'journalArticle',
  key,
  version: 1,
  title,
  date,
  creators: people.map((lastName) => ({ creatorType: 'author', lastName })),
});

const pdf = (key: string, parentItem: string, filename: string): Item => ({
  itemType: 'attachment',
  key,
  version: 1,
  parentItem,
  filename,
  title: filename,
  contentType: 'application/pdf',
});

const PAPERS: readonly Item[] = [
  paper('DYNAMIC2', {
    title: 'Dynamic systems theory',
    date: '2021',
    people: ['Sample', 'Example'],
  }),
  paper('BALANCE2', {
    title:
      'How people keep their balance on a moving surface when the surface, the light and the sound all change at the same time: a study of 412 adults in four countries over eleven years, with a discussion of what earlier methods could and could not show',
    date: '2023',
    people: ['Ferrow', 'Quill', 'Adeyemi', 'Lindqvist', 'Marsh', 'Tamm'],
  }),
  paper('REACHING', { title: 'Reaching in the dark', date: '2019', people: ['Okoro', 'Varga'] }),
  paper('SMALLSAM', {
    title: 'Small samples, large claims',
    date: '2024',
    people: ['Sample', 'Example'],
  }),
  paper('TREADMIL', { title: 'Walking with a treadmill', date: '2017', people: ['Tamm'] }),
];

const FILES: readonly Item[] = [
  pdf('DYNAFILE', 'DYNAMIC2', 'sample-example-2021.pdf'),
  pdf('BALAFILE', 'BALANCE2', 'ferrow-2023.pdf'),
  pdf('REACFILE', 'REACHING', 'okoro-varga-2019.pdf'),
  pdf('REACNOTE', 'REACHING', 'okoro-varga-2019-supplement.pdf'),
];

const COLLECTIONS = [
  { key: 'THESIS22', name: 'Thesis reading', version: 1, parentCollection: false },
  { key: 'LECTURES', name: 'Lectures', version: 1, parentCollection: false },
  { key: 'METHODS2', name: 'Methods', version: 1, parentCollection: false },
];

const rows = (items: readonly object[]) => items.map((data) => ({ data }));

const answer = (path: string): readonly object[] | object | undefined => {
  if (path.startsWith('collections?')) return rows(COLLECTIONS);
  const parent = /^items\/(\w+)\/children/.exec(path)?.[1];
  if (parent) return rows(FILES.filter((file) => file.parentItem === parent));
  const key = /^items\/(\w{8})$/.exec(path)?.[1];
  if (key) return rows([...PAPERS, ...FILES].filter((item) => item.key === key)).at(0);
  if (!path.includes('items/top?')) return undefined;
  const query = new URLSearchParams(path.split('?')[1]).get('q')?.toLowerCase() ?? '';
  return rows(PAPERS.filter(({ title = '' }) => title.toLowerCase().includes(query)));
};

const PERMISSIONS = { library: true, files: true, notes: true, write: true };

export const sampleClient = (permissions: Partial<Client['permissions']> = {}): Client => ({
  server: 'cloud',
  account: '42',
  permissions: { ...PERMISSIONS, ...permissions },
  request: (path) => {
    const body = answer(path);
    return body
      ? Promise.resolve(Response.json(body, { headers: { 'Last-Modified-Version': '1' } }))
      : Promise.reject(new Error('This example only lists papers.'));
  },
});

/** "Dynamic systems theory" is in the library here already. */
export const linkedPapers: Paper[] = [
  createPaper({
    title: 'Dynamic systems theory',
    scope: 'personal',
    source: { kind: 'zotero', account: '42', itemKey: 'DYNAMIC2', attachmentKey: 'DYNAFILE' },
  }),
];

export const smallSamples = PAPERS[3];
