import { z } from 'zod';
import type { Client, Transport } from './api.types.js';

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
