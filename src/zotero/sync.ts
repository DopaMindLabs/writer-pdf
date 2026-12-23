import { z } from 'zod';
import {
  belongsTo,
  linkPaper,
  restorePaper,
  editSchema,
  keySchema,
  reconcile,
  recordSchema,
  type Fields,
  type Item,
  type Paper,
  type ZoteroSource,
} from '@dopamindlabs/writer-pdf/library';
import { children, newItemKey, readItem, writeJson, ZoteroError, type Client } from './api.js';

export const operationSchema = z.strictObject({
  key: keySchema,
  base: recordSchema,
  patch: editSchema,
  action: z.enum(['edit', 'create', 'delete']),
  confirmed: z.boolean(),
  conflict: recordSchema.nullable().optional(),
});
export type Operation = z.infer<typeof operationSchema>;
export interface Research {
  paper: Paper;
  queue: Operation[];
}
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
const editable = (item: Item, source: ZoteroSource) => {
  if (!belongsTo(source, item) || item.annotationIsExternal || item.itemType === 'attachment')
    throw new Error('Read-only item');
  return item;
};
const child = (item: Item) => item.itemType === 'annotation' || item.itemType === 'note';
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
const getOptional = async (client: Client, key: string) => {
  try {
    return await readItem(client, key);
  } catch (error) {
    if (error instanceof ZoteroError && error.status === 404) return null;
    throw error;
  }
};
const referenceOnly = (source: ZoteroSource, file: Item | null) =>
  file && !file.deleted && belongsTo(source, file) ? [file] : null;
const getParents = async (client: Client, source: ZoteroSource) => {
  const file = await getOptional(client, source.attachmentKey);
  if (source.referenceOnly) return referenceOnly(source, file);
  if (
    !file ||
    file.deleted ||
    file.itemType !== 'attachment' ||
    (file.parentItem === false ? undefined : file.parentItem) !== source.itemKey
  )
    return null;
  if (!source.itemKey) return [file];
  const ref = await getOptional(client, source.itemKey);
  return ref && !ref.deleted ? [file, ref] : null;
};
const snapshot = async (client: Client, paper: Paper, source: ZoteroSource) => {
  const parents = await getParents(client, source);
  if (!parents) return { ...paper, state: 'missing' as const };
  const items = parents.concat(await children(client, source.attachmentKey));
  if (!source.referenceOnly && source.itemKey && client.permissions.notes) {
    items.push(...(await children(client, source.itemKey)).filter((i) => i.itemType === 'note'));
  }
  const keys = new Set(items.map((i) => i.key));
  const deleted = paper.records
    .filter((i) => i.version > 0 && child(i) && !keys.has(i.key) && (i.itemType !== 'note' || client.permissions.notes))
    .map((i) => i.key);
  return reconcile(paper, { items, deleted });
};
const equal = (a: Item[keyof Item], b: Item[keyof Item]) => JSON.stringify(a) === JSON.stringify(b);
const itemFields = recordSchema.keyof().options;
const editFields = editSchema.keyof().options;
const matchesFields = (fields: Partial<Item>, item: Item) =>
  itemFields.every((key) => !Object.hasOwn(fields, key) || equal(fields[key], item[key]));
const overlap = (op: Operation, remote: Item) => {
  if (remote.version === op.base.version) return false;
  if (op.action === 'delete') return true;
  return editFields.some((key) =>
    Object.hasOwn(op.patch, key) && !equal(op.base[key], remote[key]) && !equal(op.patch[key], remote[key]),
  );
};
const assertAction = (op: Operation) => {
  if (op.action === 'delete' && (!op.confirmed || !child(op.base))) throw new Error('Unsafe deletion');
  if (op.action === 'create' && (!child(op.base) || op.base.version !== 0)) throw new Error('Invalid child');
};
const assertTarget = (op: Operation, source: ZoteroSource, remote?: Item) => {
  if (op.key !== op.base.key || !belongsTo(source, op.base)) throw new Error('Mismatched Zotero operation');
  if (remote && (remote.itemType !== op.base.itemType || remote.parentItem !== op.base.parentItem))
    throw new Error('Zotero item moved');
  assertAction(op);
  editable(remote ?? op.base, source);
};
export const createRemote = async (client: Client, item: Item) => {
  const response = await writeJson(client, 'items', { data: [recordSchema.parse(item)] });
  const result = z
    .object({
      successful: z.object({ '0': z.object({ data: recordSchema }).optional() }),
      failed: z.object({ '0': z.object({ code: z.int() }).optional() }),
    })
    .parse(await response.json());
  const saved = result.successful['0'];
  if (saved?.data.key !== item.key) throw new ZoteroError(result.failed['0']?.code ?? 400);
  return saved.data;
};
const matchesCreate = (op: Operation, item: Item) => {
  const { key, version, ...fields } = { ...op.base, ...op.patch };
  return key === item.key && version === 0 && matchesFields(fields, item);
};
const send = async (client: Client, op: Operation, remote: Item | undefined) => {
  if (op.action === 'create') {
    if (remote?.version) return matchesCreate(op, remote) ? { item: remote } : { conflict: remote };
    return { item: await createRemote(client, { ...op.base, ...op.patch }) };
  }
  if (!remote) return op.action === 'delete' ? { deleted: true } : { conflict: null };
  if (overlap(op, remote)) return { conflict: remote };
  const path = 'items/' + op.key;
  if (op.action === 'delete') {
    await client.request(path, { method: 'DELETE', headers: { 'If-Unmodified-Since-Version': String(remote.version) } });
    return { deleted: true };
  }
  if (!matchesFields(op.patch, remote)) {
    await writeJson(client, path, { data: op.patch, version: remote.version });
  }
  return { item: await readItem(client, op.key) };
};

const preserveDrafts = (state: Research) => {
  const records = state.paper.records.map((item) => {
    const op = state.queue.find((o) => o.key === item.key);
    return op?.action === 'edit' ? { ...item, ...op.patch } : item;
  });
  return { ...state, paper: { ...state.paper, records } };
};
export const syncPaper = async (client: Client, state: Research): Promise<Research> => {
  const source = state.paper.source;
  if (source.kind !== 'zotero' || state.paper.state === 'removed' || state.paper.state === 'archived') return state;
  if (source.account !== client.account) throw new Error('Reconnect the original Zotero account');
  const paper = await snapshot(client, state.paper, source);
  if (paper.state !== 'active') return { ...state, paper };
  if (!client.permissions.write) return preserveDrafts({ ...state, paper });
  return flush(client, { paper, queue: state.queue }, source);
};
const blocked = (op: Operation, client: Client) => op.base.itemType === 'note' && !client.permissions.notes;
const flush = async (client: Client, state: Research, source: ZoteroSource): Promise<Research> => {
  let paper = state.paper;
  const queue: Operation[] = [];
  for (const entry of state.queue) {
    const op = operationSchema.parse(entry);
    if (op.conflict !== undefined) {
      queue.push(op);
      continue;
    }
    const remote = paper.records.find((r) => r.key === op.key && r.version > 0);
    assertTarget(op, source, remote);
    if (blocked(op, client)) {
      queue.push(op);
      continue;
    }
    try {
      const answer = await send(client, op, remote);
      if (answer.conflict !== undefined) queue.push({ ...op, conflict: answer.conflict });
      if (answer.item) paper = reconcile(paper, { items: [answer.item], deleted: [] });
      if (answer.deleted) paper = reconcile(paper, { items: [], deleted: [op.key] });
    } catch (error) {
      if (!(error instanceof ZoteroError) || error.status !== 412) throw error;
      queue.push({ ...op, conflict: await getOptional(client, op.key) });
    }
  }
  return { paper, queue };
};
