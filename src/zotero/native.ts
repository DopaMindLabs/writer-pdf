import { invoke, isTauri } from '@tauri-apps/api/core';
import { z } from 'zod';
import { connectDesktop, desktop } from './connection.js';
import type { Transport } from './api.types.js';
import type { Vault } from './deviceVault.js';

export const canUseDesktop = () => isTauri() && !/Android|iPhone|iPad|iPod/.test(navigator.userAgent);
const reply = z.object({
  status: z.int().min(200).max(599),
  headers: z.record(z.string(), z.string()),
  body: z.string(),
});
const localRequest: Transport = async (url, init) => {
  if (!url.startsWith(desktop)) throw new Error('Zotero Desktop required');
  init.signal?.throwIfAborted();
  const path = url.slice(desktop.length);
  const headers = Object.fromEntries(new Headers(init.headers).entries());
  if (init.body instanceof URLSearchParams) headers['content-type'] = 'application/x-www-form-urlencoded';
  const body = typeof init.body === 'string' || init.body instanceof URLSearchParams ? init.body.toString() : null;
  const response = reply.parse(await invoke('zotero_request', { path, headers, method: init.method, body }));
  init.signal?.throwIfAborted();
  return new Response(response.body.length ? response.body : null, response);
};
const upload = async (url: string, file: File) => {
  const path = new URL(url, desktop);
  if (!path.href.startsWith(desktop + 'local/uploads/')) throw new Error('Invalid upload destination');
  const data = new Uint8Array(await file.arrayBuffer());
  const parts: string[] = [];
  for (let i = 0; i < data.length; i += 24576) parts.push(btoa(String.fromCharCode(...data.slice(i, i + 24576))));
  const res = await localRequest(path.href, {
    method: 'POST',
    headers: { 'Content-Type': 'application/pdf' },
    body: parts.join(''),
  });
  if (!res.ok) throw new Error('Zotero upload failed');
};
export const nativeClient = async (vault: Vault, signal: AbortSignal, authorise = false) => {
  if (!canUseDesktop()) throw new Error('Use the desktop app for local Zotero files');
  const { server } = await connectDesktop({ fetch: localRequest, signal });
  const apiKey = z
    .string()
    .optional()
    .parse(await vault.read('grant/' + server));
  const fetch: Transport = (url, init) => {
    if (new Headers(init.headers).get('Zotero-Server-ID') !== server && url !== desktop)
      throw new Error('Zotero database changed');
    return localRequest(url, init);
  };
  return connectDesktop({
    fetch,
    signal,
    apiKey,
    authorise,
    upload,
    remember: (id, key) => vault.save('grant/' + id, key),
    download: async (key) =>
      new Blob([await invoke<ArrayBuffer>('zotero_pdf', { key, server })], { type: 'application/pdf' }),
  });
};
export const launchSignIn = async (url: string) => {
  if (!url.startsWith('https://www.zotero.org/oauth/authorize?')) throw new Error('Invalid authorisation URL');
  if (isTauri()) await (await import('@tauri-apps/plugin-opener')).openUrl(url);
  else window.open(url, '_blank', 'noopener,noreferrer');
};
