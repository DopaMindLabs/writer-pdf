import { z } from 'zod';
import { md5 } from '@noble/hashes/legacy.js';
import { bytesToHex } from '@noble/hashes/utils.js';
import { createPaper, keySchema, type Item, type ZoteroSource, type Fields } from '@dopamindlabs/writer-pdf/library';
import { newItemKey, readItem } from './api.js';
import { ZoteroError } from './connection.js';
import type { Client, Transport } from './api.types.js';
import { createRemote } from './remoteWrite.js';
import { syncPaper } from './syncPaper.js';

const MAX_BYTES = 100 * 1024 * 1024;
const storageUrl = (value: string) => {
  const url = new URL(value);
  const allowed = /^(?:zoterofilestorage\.s3(?:[.-][\w-]+)?\.amazonaws\.com|files\.zotero\.(?:org|net))$/;
  if (url.protocol !== 'https:' || url.port || url.username || url.password || !allowed.test(url.hostname))
    throw new Error('Unrecognised storage location');
  return url.href;
};
const checksum = async (blob: Blob) => bytesToHex(md5(new Uint8Array(await blob.arrayBuffer())));
const verify = async (file: Blob, expected?: string) => {
  if (file.size > MAX_BYTES || (await file.slice(0, 4).text()) !== '%PDF') throw new Error('Invalid PDF or over 100 MB');
  if (expected && (await checksum(file)) !== expected)
    throw new Error('The PDF has changed. Check its attachment in Zotero.');
  return file;
};
export const openReference = async (client: Client, ref: Item, scope: string) => {
  if (['attachment', 'annotation', 'note'].includes(ref.itemType) || ref.deleted) throw new Error('Choose a reference');
  const source: ZoteroSource = {
    kind: 'zotero',
    account: client.account,
    attachmentKey: ref.key,
    itemKey: ref.key,
    referenceOnly: true,
  };
  const paper = createPaper({ source, scope, title: ref.title ?? 'Untitled' });
  return (await syncPaper(client, { paper, queue: [] })).paper;
};
export const openAttachment = async (client: Client, file: Item, scope: string) => {
  if (file.itemType !== 'attachment' || file.contentType !== 'application/pdf' || file.deleted)
    throw new Error('Choose a PDF attachment');
  const source: ZoteroSource = {
    kind: 'zotero',
    account: client.account,
    attachmentKey: file.key,
    itemKey: typeof file.parentItem === 'string' ? file.parentItem : undefined,
    fingerprint: file.md5 ?? undefined,
  };
  const paper = createPaper({ source, scope, title: file.title ?? file.filename ?? 'PDF' });
  return (await syncPaper(client, { paper, queue: [] })).paper;
};
interface TransferOptions {
  fetch?: Transport;
  signal?: AbortSignal;
}
const direct = async (url: string, init: RequestInit, options: TransferOptions) => {
  const response = await (options.fetch ?? globalThis.fetch)(storageUrl(url), {
    ...init,
    signal: options.signal,
    redirect: 'error',
    cache: 'no-store',
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
  });
  if (!response.ok) throw new ZoteroError(response.status);
  return response;
};
export const fetchPdf = async (client: Client, source: ZoteroSource, options: TransferOptions = {}) => {
  if (source.referenceOnly) throw new Error('Choose an attachment');
  if (source.account !== client.account || !client.permissions.files) throw new Error('No file access');
  const key = keySchema.parse(source.attachmentKey);
  if (client.download) return verify(await client.download(key), source.fingerprint);
  const response = await client.request('items/' + key + '/file/view/url');
  const signal =
    options.signal && client.signal
      ? AbortSignal.any([options.signal, client.signal])
      : (options.signal ?? client.signal);
  const remote = await direct((await response.text()).trim(), {}, { ...options, signal });
  if (Number(remote.headers.get('Content-Length')) > MAX_BYTES) throw new Error('PDF exceeds 100 MB');
  return verify(await remote.blob(), source.fingerprint);
};
export const uploadPlan = async (file: File, parentItem?: string) => {
  await verify(file);
  return {
    key: newItemKey(),
    parentItem: parentItem ? keySchema.parse(parentItem) : undefined,
    md5: await checksum(file),
    filename: file.name,
    mtime: file.lastModified,
  };
};
export type UploadPlan = Awaited<ReturnType<typeof uploadPlan>>;
const ticket = z.union([
  z.object({ exists: z.literal(1) }),
  z.object({
    url: z.string(),
    prefix: z.string(),
    suffix: z.string(),
    contentType: z.string(),
    uploadKey: z.string(),
  }),
]);
const ensureFile = async (client: Client, plan: UploadPlan) => {
  const { key, parentItem, filename } = plan;
  if (!filename || /[\\/]/.test(filename)) throw new Error('Invalid filename');
  try {
    const current = await readItem(client, key);
    if (
      current.itemType !== 'attachment' ||
      current.filename !== filename ||
      (current.parentItem === false ? undefined : current.parentItem) !== parentItem
    )
      throw new Error('Different attachment');
    if (current.md5 && current.md5 !== plan.md5) throw new Error('Remote PDF changed');
    return current;
  } catch (error) {
    if (!(error instanceof ZoteroError) || error.status !== 404) throw error;
  }
  return createRemote(client, {
    key,
    version: 0,
    itemType: 'attachment',
    title: filename,
    parentItem,
    filename,
    contentType: 'application/pdf',
    linkMode: 'imported_file',
  });
};
export const uploadPdf = async (client: Client, file: File, plan: UploadPlan) => {
  if (!client.permissions.write || !client.permissions.files) throw new Error('No file write permission');
  await verify(file, plan.md5);
  const item = await ensureFile(client, plan);
  if (item.md5 === plan.md5) return item;
  const path = 'items/' + item.key + '/file';
  const headers = { 'If-None-Match': '*', 'Content-Type': 'application/x-www-form-urlencoded' };
  const body = new URLSearchParams({
    filename: plan.filename,
    md5: plan.md5,
    mtime: String(plan.mtime),
    filesize: String(file.size),
  });
  const grant = ticket.parse(await (await client.request(path, { method: 'POST', headers, body })).json());
  if ('url' in grant) {
    const send = {
      method: 'POST',
      headers: { 'Content-Type': grant.contentType },
      body: new Blob([grant.prefix, file, grant.suffix]),
    };
    if (client.server === 'cloud') await direct(grant.url, send, { signal: client.signal });
    else if (client.upload) await client.upload(grant.url, file);
    else throw new Error('Desktop file transfer unavailable');
    await client.request(path, { method: 'POST', headers, body: new URLSearchParams({ upload: grant.uploadKey }) });
  }
  const saved = await readItem(client, plan.key);
  if (saved.md5 !== plan.md5) throw new Error('Zotero upload could not be verified');
  return saved;
};
interface ReferenceDraft {
  readonly type: 'book' | 'journalArticle' | 'bookSection' | 'document';
  readonly fields: Fields;
  readonly key?: string;
}
export const createReference = async (client: Client, { type, fields, key = newItemKey() }: ReferenceDraft) => {
  try {
    const current = await readItem(client, key);
    if (current.itemType !== type || current.title !== fields.title || current.deleted)
      throw new Error('Zotero reference changed. Select the intended reference.');
    return current;
  } catch (error) {
    if (!(error instanceof ZoteroError) || error.status !== 404) throw error;
  }
  return createRemote(client, { ...fields, itemType: type, key, version: 0 });
};
