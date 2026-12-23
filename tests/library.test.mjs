import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createPaper,
  removePaper,
  restorePaper,
  reconcile,
  libraryView,
  expireRemoval,
  paperSchema,
  keepLocal,
  linkPaper,
} from '@dopamindlabs/writer-pdf/library';
import { search, indexPages } from '@dopamindlabs/writer-pdf/search';
import { cite, toRis } from '@dopamindlabs/writer-pdf/citations';

const source = { kind: 'zotero', account: '42', attachmentKey: 'ABCDEFGH', itemKey: 'ABCDEFGJ', fingerprint: 'abc' };
const item = {
  key: source.attachmentKey,
  version: 3,
  itemType: 'attachment',
  parentItem: source.itemKey,
  contentType: 'application/pdf',
};
const annotation = {
  key: 'BCDEFGHJ',
  version: 4,
  itemType: 'annotation',
  annotationComment: 'Keep',
  annotationText: 'quote',
  parentItem: item.key,
};
const note = { key: 'BCDEFGHK', version: 2, itemType: 'note', parentItem: source.itemKey, note: 'Read more' };
const linked = () =>
  reconcile(createPaper({ scope: 's', source, title: 'Paper' }), { items: [item, annotation, note], deleted: [] });
test('removing a paper changes only this membership, without modifying its source or research', () => {
  const paper = linked();
  const removed = removePaper(paper, 100);
  assert.equal(removed.state, 'removed');
  assert.equal(paper.state, 'active');
  assert.equal(removed.records.length, 3);
  assert.deepEqual(libraryView([removed]).active, []);
  assert.deepEqual(restorePaper(removed), paper);
  assert.equal(expireRemoval(removed, Date.now()).state, 'archived');
  assert.equal(expireRemoval(removePaper(keepLocal(paper, 'local'), 1), Date.now()), null);
  assert.throws(() => paperSchema.parse({ ...paper, blob: new Blob() }));
});
test('parent loss trumps child deletions, unrelated sources and stale responses', () => {
  const paper = linked();
  const missing = reconcile(paper, { items: [], deleted: [note.key, item.key, annotation.key] });
  assert.equal(missing.state, 'missing');
  assert.deepEqual(missing.records, paper.records);
  assert.equal(reconcile(missing, { items: [], deleted: [annotation.key] }).records.length, 3);
  assert.equal(reconcile(paper, { items: [{ ...item, deleted: 1 }], deleted: [] }).state, 'missing');
  assert.equal(reconcile(missing, { items: [item], deleted: [] }).state, 'active');
  assert.deepEqual(reconcile(paper, { items: [{ ...item, version: 1 }], deleted: [] }), paper);
  assert.throws(() => linkPaper(missing, { ...source, account: '99' }));
  assert.throws(() => linkPaper(missing, { ...source, fingerprint: 'other' }));
});
test('individual deletions are recoverable and never wipe private notes', () => {
  const paper = linked();
  const after = reconcile(paper, { items: [], deleted: [annotation.key] });
  assert.equal(after.trash[0].record.annotationComment, 'Keep');
  assert.deepEqual(
    after.records.map((r) => r.key),
    [item.key, note.key],
  );
});
test('index uses accent-insensitive partial matching and returns the original text', () => {
  const index = indexPages(['Café attractors.', 'No match']);
  assert.equal(search(index, 'cafe attractor')[0].page, 1);
  assert.match(search(index, 'CAFE')[0].excerpt, /Café/);
});
test('citation export handles missing data and field breaks', () => {
  const ref = { title: 'Paper\nER  - fake', authors: ['Smith, Alice'], year: '2023' };
  assert.match(cite(ref, 'apa', 3).inline, /Smith, 2023, p. 3/);
  assert.equal(
    toRis(ref)
      .split('\n')
      .filter((l) => l.startsWith('ER  -')).length,
    1,
  );
});
test('Writer hand-off validates quotations without copying PDF data or account IDs', async () => {
  const { handOffSchema } = await import('@dopamindlabs/writer-pdf/citations');
  const doc = {
    format: 'writer-paper-1',
    title: 'Paper',
    citation: 'Book',
    notes: '',
    excerpts: [{ page: 1, quote: 'a', comment: '' }],
  };
  assert.deepEqual(handOffSchema.parse(doc), doc);
  assert.equal(handOffSchema.safeParse({ ...doc, file: 'hidden' }).success, false);
});
test('relink retains old quotations and unsent comments without writing them to a different attachment', async () => {
  const { queueEdit, relinkResearch } = await import('@dopamindlabs/writer-pdf/zotero');
  const draft = queueEdit({ paper: linked(), queue: [] }, annotation.key, { annotationComment: 'Offline draft' });
  const state = { ...draft, paper: { ...draft.paper, state: 'missing' } };
  const next = { ...linked(), source: { ...source, attachmentKey: 'BCDEFGHM' }, records: [note] };
  const result = relinkResearch(state, next);
  assert.equal(result.paper.id, state.paper.id);
  assert.equal(result.paper.state, 'active');
  assert.equal(result.paper.preserved.find((i) => i.key === annotation.key).annotationComment, 'Offline draft');
  assert.deepEqual(result.queue, []);
  assert.throws(() => relinkResearch(state, { ...next, source: { ...next.source, fingerprint: 'no' } }));
  assert.throws(() => relinkResearch(state, { ...next, scope: 'elsewhere' }));
  const same = relinkResearch(state, linked());
  assert.equal(same.queue.length, 1);
  assert.equal(same.paper.records.find((i) => i.key === annotation.key).annotationComment, 'Offline draft');
});
