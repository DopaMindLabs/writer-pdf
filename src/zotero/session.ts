import { z } from 'zod';
import { accountSchema, type Paper } from '@dopamindlabs/writer-pdf/library';
import { connectCloud, type Client } from './api.js';
import { nativeClient } from './native.js';
import { deviceVault } from './vault.js';
import { syncPaper, type Research } from './sync.js';

const saved = z.object({ account: accountSchema, server: z.string(), apiKey: z.string().optional() });
export interface PaperStore {
  read: (id: string) => Promise<Paper | undefined>;
  write: (paper: Paper, expected: Paper) => Promise<void>;
}
export const createSession = () => {
  const vault = deviceVault();
  let controller = new AbortController();
  let client: Client | undefined;
  const reset = () => {
    controller.abort();
    controller = new AbortController();
    client = undefined;
  };
  const enable = async (options: {
    mode: 'desktop' | 'cloud';
    apiKey?: string;
    authorise?: boolean;
    account?: string;
  }) => {
    reset();
    const signal = controller.signal;
    const next =
      options.mode === 'desktop'
        ? await nativeClient(vault, signal, options.authorise)
        : await connectCloud({ apiKey: options.apiKey ?? '', signal });
    signal.throwIfAborted();
    if (options.account && options.account !== next.account) throw new Error('Reconnect the original Zotero account');
    await exclusive('profile', async () => {
      signal.throwIfAborted();
      await vault.save('profile', { server: next.server, account: next.account, apiKey: options.apiKey });
    });
    signal.throwIfAborted();
    client = next;
    return next;
  };
  const resume = async () => {
    const signal = controller.signal;
    const profile = await exclusive('profile', async () => saved.optional().parse(await vault.read('profile')));
    if (!profile || signal.aborted) return;
    return enable({ ...profile, mode: profile.server === 'cloud' ? 'cloud' : 'desktop' });
  };
  const disable = async () => {
    reset();
    await exclusive('profile', async () => {
      const profile = saved.optional().parse(await vault.read('profile'));
      await vault.clear('profile');
      if (profile) await vault.clear('grant/' + profile.server);
    });
  };
  return { enable, resume, disable, vault, current: () => client, stop: reset };
};
export type Session = ReturnType<typeof createSession>;

const exclusive = async <T>(id: string, action: () => Promise<T>) =>
  typeof navigator !== 'undefined' && 'locks' in navigator ? navigator.locks.request('research:' + id, action) : action();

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
