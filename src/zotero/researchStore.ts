import type { Session } from './session.js';
import type { PaperStore } from './researchStore.types.js';
import { exclusive } from './exclusive.js';
import { syncPaper, type Research } from './sync.js';

export const researchStore = (session: Session, store: PaperStore) => {
  const change = (id: string, edit: (state: Research) => Research | Promise<Research>) =>
    exclusive(id, async () => {
      const paper = await store.read(id);
      if (!paper) throw new Error('Paper unavailable');
      const queue = paper.source.kind === 'local' ? [] : await session.vault.readQueue(id);
      const next = await edit({ paper, queue });
      const differs = JSON.stringify(next.paper) !== JSON.stringify(paper);
      if (differs) await store.write(next.paper, paper);
      if (paper.source.kind === 'zotero') await session.vault.saveQueue(id, next.queue);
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
  return { change, sync };
};
