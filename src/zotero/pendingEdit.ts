import { z } from 'zod';
import { paperSchema, type Paper } from '@dopamindlabs/writer-pdf/library';
import { operationSchema, type Research } from './syncPaper.types.js';
import type { PaperStore } from './researchStore.types.js';
import type { Vault } from './deviceVault.js';

const pendingSchema = z.strictObject({
  before: z.string(),
  after: z.string(),
  queue: z.array(operationSchema),
});

const revision = async (paper: Paper) => {
  const canonical = JSON.stringify(paperSchema.parse(paper));
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(canonical));
  return Array.from(new Uint8Array(digest)).join('-');
};

/** The host and the device vault cannot share a transaction. Recover under the paper lock before reading any queue. */
export const recoverQueue = async (vault: Vault, paper: Paper) => {
  if (paper.source.kind === 'local') return [];
  const key = 'pending/' + paper.id;
  const pending = pendingSchema.optional().parse(await vault.read(key));
  if (!pending) return vault.readQueue(paper.id);
  const current = await revision(paper);
  if (current === pending.after) await vault.saveQueue(paper.id, pending.queue);
  else if (current !== pending.before) throw new Error('Paper changed during an interrupted save. Sync paused.');
  await vault.clear(key);
  return vault.readQueue(paper.id);
};

export const persistResearch = async (
  { vault, store }: { readonly vault: Vault; readonly store: PaperStore },
  previous: Research,
  next: Research,
) => {
  const { paper, queue } = previous;
  const id = paper.id;
  if (id !== next.paper.id) throw new Error('Paper identity changed');
  const writePaper = JSON.stringify(next.paper) !== JSON.stringify(paper);
  const writeQueue = paper.source.kind === 'zotero' && JSON.stringify(next.queue) !== JSON.stringify(queue);
  if (!writeQueue) {
    if (writePaper) await store.write(next.paper, paper);
    return;
  }
  const operations = z.array(operationSchema).parse(next.queue);
  if (!writePaper) return vault.saveQueue(id, operations);
  const key = 'pending/' + id;
  await vault.save(key, { before: await revision(paper), after: await revision(next.paper), queue: operations });
  try {
    await store.write(next.paper, paper);
  } catch (error) {
    // A rejected conditional host write leaves the previous queue authoritative.
    await vault.clear(key);
    throw error;
  }
  await vault.saveQueue(id, operations);
  await vault.clear(key);
};
