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

const reference = {
  itemType: 'book',
  key: 'ABCDEFGH',
  version: 1,
  title: 'Patterns of motion',
  date: '2021',
  creators: [{ creatorType: 'author', firstName: 'A.', lastName: 'Sample' }],
  tags: [{ tag: 'attractors' }],
};
const note = {
  itemType: 'note',
  key: 'CDEFGHJK',
  version: 1,
  parentItem: reference.key,
  note: '<p>Definition on page 12, then the pendulum as the worked example.</p>',
};
const highlight = {
  itemType: 'annotation',
  key: 'DEFGHJKL',
  version: 1,
  annotationText:
    'An attractor can be a single state, a cycle, or something that never quite repeats.',
};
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
  paper: reconcile(paper, { items: [reference, attachment, note], deleted: [] }),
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

/** The note was deleted in Zotero after it changed here. */
const changedNote = queueEdit(original, note.key, {
  note: '<p>Definition on page 12, then a pendulum of my own.</p>',
});
export const deletedInZotero: Research = {
  paper: changedNote.paper,
  queue: changedNote.queue.map((op) => ({ ...op, conflict: null })),
};

export const withDeleted: Research = {
  paper: {
    ...original.paper,
    trash: [{ record: highlight, removedAt: Date.now() - 6 * 86_400_000 }],
  },
  queue: [],
};

export const missing: Research = { paper: { ...original.paper, state: 'missing' }, queue: [] };
