import { z } from 'zod';
import { accountSchema } from '@dopamindlabs/writer-pdf/library';
import { connectCloud } from './connection.js';
import type { Client } from './api.types.js';
import { nativeClient } from './native.js';
import { deviceVault } from './deviceVault.js';
import { exclusive } from './exclusive.js';

const saved = z.object({ account: accountSchema, server: z.string(), apiKey: z.string().optional() });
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
