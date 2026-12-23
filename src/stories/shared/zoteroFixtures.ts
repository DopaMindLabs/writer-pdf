import { createPaper, reconcile } from '@dopamindlabs/writer-pdf/library';
import { queueEdit, type Client, type Research } from '@dopamindlabs/writer-pdf/zotero';

export const exampleClient = (write: boolean): Client => ({
  server: 'cloud',
  account: '42',
  permissions: { library: true, files: true, notes: true, write },
  request: (path) => {
    if (path.startsWith('collections?')) return Promise.resolve(Response.json([]));
    return Promise.reject(new Error('This example only lists collections.'));
  },
});

const reference = { itemType: 'book', key: 'ABCDEFGH', version: 1, title: 'Patterns of motion' };
const attachment = {
  itemType: 'attachment',
  key: 'BCDEFGHJ',
  version: 1,
  parentItem: reference.key,
  contentType: 'application/pdf',
};
const paper = createPaper({
  title: reference.title,
  scope: 'personal',
  source: { kind: 'zotero', account: '42', itemKey: reference.key, attachmentKey: attachment.key },
});

export const original: Research = {
  paper: reconcile(paper, { items: [reference, attachment], deleted: [] }),
  queue: [],
};

export const pending = queueEdit(original, reference.key, { title: 'Patterns of motion in water' });

export const conflicting: Research = {
  paper: pending.paper,
  queue: pending.queue.map((op) => ({
    ...op,
    conflict: { ...reference, version: 2, title: 'Patterns of motion in air' },
  })),
};
