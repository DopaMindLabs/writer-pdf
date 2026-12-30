import { belongsTo, reconcile, type Item, type Paper, type ZoteroSource } from '@dopamindlabs/writer-pdf/library';
import { children, readItem } from './api.js';
import type { Client } from './api.types.js';
import { ZoteroError } from './connection.js';
import { child } from './drafts.js';
import { assertTarget, send } from './remoteWrite.js';
import { operationSchema, type Operation, type Research } from './syncPaper.types.js';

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
