import { z } from 'zod';
import { belongsTo, editSchema, recordSchema, type Item, type ZoteroSource } from '@dopamindlabs/writer-pdf/library';
import { readItem, writeJson } from './api.js';
import type { Client } from './api.types.js';
import { ZoteroError } from './connection.js';
import { child, editable } from './drafts.js';
import type { Operation } from './syncPaper.types.js';

const equal = (a: Item[keyof Item], b: Item[keyof Item]) => JSON.stringify(a) === JSON.stringify(b);
const itemFields = recordSchema.keyof().options;
const editFields = editSchema.keyof().options;
const matchesFields = (fields: Partial<Item>, item: Item) =>
  itemFields.every((key) => !Object.hasOwn(fields, key) || equal(fields[key], item[key]));
const overlap = (op: Operation, remote: Item) => {
  if (remote.version === op.base.version) return false;
  if (op.action === 'delete') return true;
  return editFields.some(
    (key) => Object.hasOwn(op.patch, key) && !equal(op.base[key], remote[key]) && !equal(op.patch[key], remote[key]),
  );
};
const assertAction = (op: Operation) => {
  if (op.action === 'delete' && (!op.confirmed || !child(op.base))) throw new Error('Unsafe deletion');
  if (op.action === 'create' && (!child(op.base) || op.base.version !== 0)) throw new Error('Invalid child');
};
export const assertTarget = (op: Operation, source: ZoteroSource, remote?: Item) => {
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
export const send = async (client: Client, op: Operation, remote: Item | undefined) => {
  if (op.action === 'create') {
    if (remote?.version) return matchesCreate(op, remote) ? { item: remote } : { conflict: remote };
    return { item: await createRemote(client, { ...op.base, ...op.patch }) };
  }
  if (!remote) return op.action === 'delete' ? { deleted: true } : { conflict: null };
  if (overlap(op, remote)) return { conflict: remote };
  const path = 'items/' + op.key;
  if (op.action === 'delete') {
    await client.request(path, {
      method: 'DELETE',
      headers: { 'If-Unmodified-Since-Version': String(remote.version) },
    });
    return { deleted: true };
  }
  if (!matchesFields(op.patch, remote)) {
    await writeJson(client, path, { data: op.patch, version: remote.version });
  }
  return { item: await readItem(client, op.key) };
};
