import type { Session } from './createSession.js';
import type { PaperStore } from './researchStore.types.js';
import { exclusive } from './exclusive.js';
import { persistResearch, recoverQueue } from './pendingEdit.js';
import { syncPaper } from './syncPaper.js';
import type { Research } from './syncPaper.types.js';

export const researchStore = (session: Session, store: PaperStore) => {
  const read = async (id: string) => {
    const paper = await store.read(id);
    if (paper?.id !== id) throw new Error('Paper unavailable');
    return { paper, queue: await recoverQueue(session.vault, paper) };
  };
  const readQueue = (id: string) => exclusive(id, async () => (await read(id)).queue);
  const change = (id: string, edit: (state: Research) => Research | Promise<Research>) =>
    exclusive(id, async () => {
      const current = await read(id);
      const next = await edit(current);
      await persistResearch({ vault: session.vault, store }, current, next);
      return next;
    });
  const sync = (id: string) =>
    change(id, async (state) => {
      const active = session.current();
      if (!active) return state;
      const result = await syncPaper(active, state);
      if (session.current() !== active) throw new Error('Connection closed');
      return result;
    });
  return { change, sync, readQueue };
};
