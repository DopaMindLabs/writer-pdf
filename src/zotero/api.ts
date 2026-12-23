import { z } from 'zod';
import { keySchema, recordSchema, type Fields, type Item } from '@dopamindlabs/writer-pdf/library';
import type { Client } from './api.types.js';

const result = z.object({ data: recordSchema });
const collection = z.object({
  key: keySchema,
  name: z.string(),
  version: z.int(),
  parentCollection: keySchema.or(z.literal(false)),
});
export type Collection = z.infer<typeof collection>;
export const listCollections = async (client: Client, start = 0) => {
  const response = await client.request('collections?limit=100&start=' + String(start));
  return z
    .array(z.object({ data: collection }))
    .parse(await response.json())
    .map((row) => row.data);
};
export const browse = async (
  client: Client,
  options: { query?: string; start?: number; collection?: string; parent?: string } = {},
) => {
  const { query = '', start = 0, collection, parent } = options;
  const prefix = collection ? 'collections/' + keySchema.parse(collection) + '/' : '';
  const path = parent ? 'items/' + keySchema.parse(parent) + '/children' : prefix + 'items/top';
  const params = new URLSearchParams({ limit: '100', start: String(start) });
  if (query) params.set('q', query);
  const response = await client.request(path + '?' + params.toString());
  return z
    .array(result)
    .parse(await response.json())
    .map((row) => row.data);
};
export const children = async (client: Client, parent: string) => {
  const records: Item[] = [];
  for (let page = 0; page < 1000; page++) {
    const items = await browse(client, { parent, start: 100 * page });
    records.push(...items.filter((i) => i.parentItem === parent));
    if (items.length < 100) return records;
  }
  throw new Error('Too many Zotero child items');
};
export const readItem = async (client: Client, key: string) => {
  const response = await client.request('items/' + keySchema.parse(key));
  const { data } = result.parse(await response.json());
  if (key !== data.key) throw new Error('Unexpected Zotero item');
  return data;
};
// Both APIs report the library version on list requests. Desktop has no /deleted feed.
// Refresh only linked item snapshots on a change, including when a file disappears.
export const changesSince = async (client: Client, since: number) => {
  const response = await client.request('items?limit=1&format=keys');
  const version = Number(response.headers.get('Last-Modified-Version'));
  if (!Number.isSafeInteger(version) || version <= 0) return { changed: true, version: 0 };
  return { changed: version !== since, version };
};
export const newItemKey = () => {
  const alphabet = '23456789ABCDEFGHIJKLMNPQRSTUVWXYZ'.replace('I', '');
  return Array.from(crypto.getRandomValues(new Uint8Array(8)), (v) => alphabet.charAt(v % 32)).join('');
};
type WriteRequest =
  | { readonly data: readonly Item[] | readonly Collection[]; readonly version?: never }
  | { readonly data: Fields | Pick<Collection, 'name'>; readonly version: number };

export const writeJson = (client: Client, path: string, { data, version }: WriteRequest) => {
  if (!client.permissions.write) throw new Error('Zotero write permission required');
  const headers = new Headers({ 'Content-Type': 'application/json' });
  if (version !== undefined) headers.set('If-Unmodified-Since-Version', String(version));
  return client.request(path, {
    method: version === undefined ? 'POST' : 'PATCH',
    headers,
    body: JSON.stringify(data),
  });
};
export const writeCollection = async (client: Client, name: string, existing?: Collection) => {
  const label = z.string().trim().min(1).max(255).parse(name);
  if (existing)
    return writeJson(client, 'collections/' + keySchema.parse(existing.key), {
      data: { name: label },
      version: existing.version,
    });
  const response = await writeJson(client, 'collections', {
    data: [{ key: newItemKey(), version: 0, name: label, parentCollection: false }],
  });
  return z.object({ successful: z.object({ '0': z.object({ data: collection }) }) }).parse(await response.json())
    .successful['0'].data;
};
