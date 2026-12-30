import { createStore, get, set, update, del } from 'idb-keyval';
import { z } from 'zod';
import { operationSchema, type Operation } from './syncPaper.types.js';

const envelope = z.object({ iv: z.instanceof(Uint8Array), bytes: z.instanceof(ArrayBuffer) });
const encoder = new TextEncoder();
const store = () => createStore('writer-zotero-device', 'secrets');
export const deviceVault = () => {
  const db = store();
  const wrappingKey = async () => {
    const current = await get<unknown>('key', db);
    if (current instanceof CryptoKey) return current;
    const candidate = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    await update<CryptoKey>('key', (existing) => existing ?? candidate, db);
    return z.instanceof(CryptoKey).parse(await get<unknown>('key', db));
  };
  const save = async (name: string, value: unknown) => {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const alg = { name: 'AES-GCM', iv, additionalData: encoder.encode(name) };
    const bytes = await crypto.subtle.encrypt(alg, await wrappingKey(), encoder.encode(JSON.stringify(value)));
    await set(name, { iv, bytes }, db);
  };
  const read = async (name: string): Promise<unknown> => {
    const row = await get<unknown>(name, db);
    if (row === undefined) return undefined;
    const { iv, bytes } = envelope.parse(row);
    const alg = { name: 'AES-GCM', iv: Uint8Array.from(iv), additionalData: encoder.encode(name) };
    const plain = await crypto.subtle.decrypt(alg, await wrappingKey(), bytes);
    return JSON.parse(new TextDecoder().decode(plain));
  };
  const readQueue = async (id: string) =>
    z
      .array(operationSchema)
      .default([])
      .parse(await read('queue/' + id));
  const saveQueue = (id: string, q: Operation[]) => (q.length ? save('queue/' + id, q) : del('queue/' + id, db));
  return { save, read, readQueue, saveQueue, clear: (name: string) => del(name, db) };
};
export type Vault = ReturnType<typeof deviceVault>;
