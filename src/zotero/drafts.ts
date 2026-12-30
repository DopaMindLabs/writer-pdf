import {
  belongsTo,
  editSchema,
  linkPaper,
  reconcile,
  recordSchema,
  restorePaper,
  type Fields,
  type Item,
  type Paper,
  type ZoteroSource,
} from '@dopamindlabs/writer-pdf/library';
import { newItemKey } from './api.js';
import { operationSchema, type Operation, type Research } from './syncPaper.types.js';

const unchanged = (from: ZoteroSource, to: ZoteroSource, paper: Paper) =>
  from.attachmentKey === to.attachmentKey && from.itemKey === to.itemKey && paper.state !== 'missing';
const matchSource = (paper: Paper, next: Paper) => {
  const from = paper.source;
  const to = next.source;
  if (
    from.kind !== 'zotero' ||
    to.kind !== 'zotero' ||
    paper.scope !== next.scope ||
    from.account !== to.account ||
    next.state !== 'active'
  )
    throw new Error('Choose a paper in the same library');
  if (unchanged(from, to, paper)) {
    return undefined;
  }
  const attaching = from.referenceOnly && from.itemKey === to.itemKey;
  if (to.referenceOnly || (!attaching && paper.state !== 'missing')) throw new Error('Choose the matching PDF');
  return attaching ? { ...restorePaper(paper), source: to } : linkPaper(paper, to);
};
/** Carry drafts for surviving records forward. Keep former children as read-only research. */
export const relinkResearch = (state: Research, next: Paper): Research => {
  const { paper } = state;
  const linked = matchSource(paper, next);
  if (linked?.source.kind !== 'zotero') return { ...state, paper: restorePaper(paper) };
  const to = linked.source;
  const records = new Map(next.records.map((r) => [r.key, r]));
  const queue = state.queue.filter((op) => belongsTo(to, op.base));
  const preserved = new Map(paper.preserved?.map((r) => [r.key, r]));
  for (const record of paper.records) {
    if (queue.some((op) => op.key === record.key)) records.set(record.key, record);
    else if (!records.has(record.key)) preserved.set(record.key, record);
  }
  for (const key of records.keys()) preserved.delete(key);
  return {
    queue,
    paper: {
      ...linked,
      state: 'active',
      title: next.title,
      records: [...records.values()],
      preserved: [...preserved.values()],
    },
  };
};
const active = (paper: Paper) => {
  if (paper.source.kind !== 'zotero' || paper.state !== 'active') throw new Error('Paper is not linked');
  return paper.source;
};
export const editable = (item: Item, source: ZoteroSource) => {
  if (!belongsTo(source, item) || item.annotationIsExternal || item.itemType === 'attachment')
    throw new Error('Read-only item');
  return item;
};
export const child = (item: Item) => item.itemType === 'annotation' || item.itemType === 'note';
const findItem = (state: Research, key: string) => {
  const item = state.paper.records.find((r) => r.key === key);
  if (!item) throw new Error('Item unavailable');
  return editable(item, active(state.paper));
};
const putOperation = (state: Research, op: Operation, record?: Item): Research => {
  const rest = state.queue.filter((p) => p.key !== op.key);
  const paper = record ? reconcile(state.paper, { items: [record], deleted: [] }) : state.paper;
  return { paper, queue: [...rest, operationSchema.parse(op)] };
};
export const queueEdit = (state: Research, key: string, input: Fields): Research => {
  const item = findItem(state, key);
  const prior = state.queue.find((o) => o.key === key);
  if (prior?.action === 'delete' || prior?.conflict !== undefined) throw new Error('Resolve previous change first');
  const patch = editSchema.parse({ ...prior?.patch, ...input });
  const base = prior?.base ?? item;
  return putOperation(
    state,
    { key, base, patch, action: prior?.action ?? 'edit', confirmed: false },
    { ...item, ...patch },
  );
};
export const queueChild = (state: Research, input: Omit<Item, 'key' | 'version'>): Research => {
  const key = newItemKey();
  const base = recordSchema.parse({ ...input, key, version: 0 });
  if (!child(editable(base, active(state.paper)))) throw new Error('Expected a note or annotation');
  return putOperation(state, { key, action: 'create', base, patch: {}, confirmed: false }, base);
};
export const queueDelete = (state: Research, key: string, confirmed: boolean): Research => {
  const base = findItem(state, key);
  if (!confirmed || !child(base)) throw new Error('Confirm deletion of a Zotero note or annotation');
  if (state.queue.some((op) => op.key === key)) throw new Error('Sync changes before deleting');
  return putOperation(state, { key, action: 'delete', base, patch: {}, confirmed: true });
};
export const resolveConflict = (state: Research, key: string, choice: 'mine' | 'remote'): Research => {
  const op = state.queue.find((p) => p.key === key);
  if (op?.conflict === undefined) throw new Error('No conflict');
  const queue = state.queue.filter((o) => o.key !== key);
  if (choice === 'remote') {
    const paper = state.paper;
    if (op.conflict) return { paper: reconcile(paper, { items: [op.conflict], deleted: [] }), queue };
    const draft = { ...op.base, ...op.patch };
    const preserved = [...(paper.preserved ?? [])].filter((i) => i.key !== key).concat(draft);
    return { paper: { ...paper, preserved, records: paper.records.filter((i) => i.key !== key) }, queue };
  }
  if (!op.conflict || op.action === 'create') throw new Error('Save as a new record instead');
  return putOperation(state, { ...op, base: op.conflict, conflict: undefined }, { ...op.conflict, ...op.patch });
};
