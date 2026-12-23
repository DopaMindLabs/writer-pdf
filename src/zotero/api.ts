import { z } from 'zod';
import { keySchema, recordSchema, type Fields, type Item } from '@dopamindlabs/writer-pdf/library';

export interface Permissions {
  library: boolean;
  write: boolean;
  files: boolean;
  notes: boolean;
}
export type Transport = (url: string, init: RequestInit) => Promise<Response>;
export interface Connection {
  account: string;
  server: string;
  permissions: Permissions;
  signal?: AbortSignal;
  request: (path: string, init?: RequestInit) => Promise<Response>;
  download?: (key: string) => Promise<Blob>;
  upload?: (url: string, file: File) => Promise<void>;
}
export type Client = Connection;
export class ZoteroError extends Error {
  constructor(
    readonly status: number,
    readonly retryAt = 0,
  ) {
    super('Zotero request failed (' + String(status) + ')');
  }
}
export const cloud = 'https://api.zotero.org/';
export const desktop = 'http://127.0.0.1:23119/api/';

interface Setup {
  url: string;
  apiKey?: string;
  server?: string;
  signal?: AbortSignal;
  fetch?: Transport;
}
const requester = ({ url, apiKey, server, signal, fetch: send = globalThis.fetch }: Setup) => {
  let retryAt = 0;
  return async (path: string, init: RequestInit = {}) => {
    if (Date.now() < retryAt) throw new ZoteroError(429, retryAt);
    const target = new URL(path, url);
    if (!target.href.startsWith(url)) throw new Error('Invalid Zotero endpoint');
    const headers = new Headers(init.headers);
    headers.set('Zotero-API-Version', '3');
    if (apiKey) headers.set('Zotero-API-Key', apiKey);
    if (server) headers.set('Zotero-Server-ID', server);
    const response = await send(target.href, {
      ...init,
      headers,
      method: init.method ?? 'GET',
      signal,
      credentials: 'omit',
      cache: 'no-store',
      redirect: 'error',
      referrerPolicy: 'no-referrer',
    });
    if (server && response.headers.get('Zotero-Server-ID') !== server) throw new Error('Zotero database changed');
    const wait = Number(response.headers.get('Backoff') ?? response.headers.get('Retry-After'));
    if (wait > 0) retryAt = Date.now() + 1000 * wait;
    if (!response.ok) throw new ZoteroError(response.status, retryAt);
    return response;
  };
};
const keyInfo = z.object({
  userID: z.int().positive(),
  access: z.object({
    user: z.object({
      library: z.boolean(),
      write: z.boolean().default(false),
      files: z.boolean().default(false),
      notes: z.boolean().default(false),
    }),
  }),
});
interface CloudOptions {
  apiKey: string;
  fetch?: Transport;
  signal?: AbortSignal;
}
export const connectCloud = async (options: CloudOptions): Promise<Client> => {
  if (!options.apiKey.trim()) throw new Error('Zotero authorisation required');
  const response = await requester({ ...options, url: cloud })('keys/current');
  const { userID, access } = keyInfo.parse(await response.json());
  if (!access.user.library) throw new Error('Personal library permission required');
  const account = String(userID);
  return {
    account,
    signal: options.signal,
    server: 'cloud',
    permissions: access.user,
    request: requester({ ...options, url: cloud + 'users/' + account + '/' }),
  };
};

interface LocalOptions {
  fetch: Transport;
  signal?: AbortSignal;
  apiKey?: string;
  authorise?: boolean;
  download?: (key: string) => Promise<Blob>;
  upload?: (url: string, file: File) => Promise<void>;
  remember?: (server: string, key: string) => Promise<void>;
}
export const connectDesktop = async (options: LocalOptions): Promise<Client> => {
  const root = await requester({ fetch: options.fetch, signal: options.signal, url: desktop })('');
  const server = z
    .string()
    .regex(/^[\w-]{1,128}$/)
    .parse(root.headers.get('Zotero-Server-ID'));
  if (root.headers.get('Zotero-API-Version') !== '3') throw new Error('Unsupported Zotero version');
  let apiKey = options.apiKey;
  let remembered = Boolean(apiKey);
  const grant = async () => {
    const reply = await requester({ fetch: options.fetch, signal: options.signal, url: desktop, server })(
      'local/authorize',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ appName: 'Writer PDF' }),
      },
    );
    const details = z.object({ key: z.string().min(1), remember: z.boolean() }).parse(await reply.json());
    apiKey = details.key;
    remembered = details.remember;
    if (remembered) await options.remember?.(server, apiKey);
  };
  if (options.authorise) await grant();
  const read = requester({ fetch: options.fetch, signal: options.signal, url: desktop + 'users/0/', server });
  const request: Client['request'] = async (path, init = {}) => {
    if (!init.method || init.method === 'GET') return read(path, init);
    if (!apiKey && options.authorise) await grant();
    if (!apiKey) throw new Error('Zotero Desktop write permission required');
    const headers = new Headers(init.headers);
    headers.set('Zotero-API-Key', apiKey);
    if (!remembered) apiKey = undefined;
    return read(path, { ...init, headers });
  };
  return {
    account: 'local-' + server,
    server,
    signal: options.signal,
    permissions: { library: true, notes: true, files: true, write: !!apiKey },
    request,
    download: options.download,
    upload: options.upload,
  };
};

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
