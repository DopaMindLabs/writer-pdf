import type { Paper } from '@dopamindlabs/writer-pdf/library';
import { changesSince, type Client } from './api.js';
import { createSession, type Session } from './session.js';
import { researchStore } from './researchStore.js';
import type { PaperStore } from './researchStore.types.js';
import { relinkResearch, type Research } from './sync.js';

export interface ProfileStore extends PaperStore {
  list: () => Promise<Paper[]>;
}
export interface ConnectionState {
  client?: Client;
  busy: boolean;
  disconnecting?: boolean;
  error?: string;
  last?: number;
  pending: number;
  revision: number;
}
export const describeError = (e: unknown) =>
  e instanceof Error && !(e instanceof TypeError)
    ? e.message
    : 'Could not reach Zotero. Check your connection and try again.';

export class ResearchController {
  readonly session: Session;
  private readonly repo: ReturnType<typeof researchStore>;
  private readonly store: ProfileStore;
  private cursor = 0;
  private listeners = new Set<() => void>();
  private state: ConnectionState = { busy: false, pending: 0, revision: 0 };
  private generation = 0;
  private channel?: BroadcastChannel;
  private retry = false;
  constructor(store: ProfileStore, session = createSession()) {
    this.session = session;
    this.store = store;
    this.repo = researchStore(session, store);
  }
  subscribe = (notify: () => void) => {
    this.listeners.add(notify);
    return () => {
      this.listeners.delete(notify);
    };
  };
  status = () => this.state;
  private background(task: Promise<void>) {
    task.catch((error: unknown) => {
      this.update({ error: describeError(error) });
    });
  }
  private update(patch: Partial<ConnectionState>) {
    this.state = { ...this.state, ...patch, revision: this.state.revision + 1 };
    this.listeners.forEach((notify) => {
      notify();
    });
  }
  async connect(options?: Parameters<Session['enable']>[0]) {
    if (this.state.disconnecting) return;
    const generation = ++this.generation;
    this.cursor = 0;
    this.update({ busy: true, error: undefined, client: undefined, last: undefined });
    try {
      const client = options ? await this.session.enable(options) : await this.session.resume();
      if (generation !== this.generation) return;
      this.update({ client, busy: false });
      if (client) await this.sync();
    } catch (error) {
      if (generation === this.generation) this.update({ busy: false, error: describeError(error) });
    }
  }
  async disconnect(notify = true) {
    if (this.state.disconnecting) return;
    if (notify) this.channel?.postMessage('stop');
    this.generation++;
    this.retry = false;
    this.update({ client: undefined, error: undefined, busy: notify, disconnecting: notify, last: undefined, pending: 0 });
    if (!notify) {
      this.session.stop();
      return;
    }
    try {
      await this.session.disable();
    } catch {
      this.update({ error: 'Could not clear this device. Try disconnecting again.' });
    } finally {
      this.update({ busy: false, disconnecting: false });
    }
  }
  private async matching(client: Client) {
    const papers = await this.store.list();
    return papers.filter(
      (p) =>
        p.source.kind === 'zotero' &&
        p.source.account === client.account &&
        (p.state === 'active' || p.state === 'missing'),
    );
  }
  private async pull(client: Client, force: boolean) {
    const papers = await this.matching(client);
    if (!papers.length) return 0;
    const changes = await changesSince(client, this.cursor);
    const refresh = force || !this.cursor || changes.changed;
    let pending = 0;
    for (const paper of papers) {
      if (this.session.current() !== client) break;
      if (!refresh && !(await this.repo.readQueue(paper.id)).length) continue;
      const next = await this.repo.sync(paper.id);
      pending += next.queue.length;
    }
    if (this.session.current() === client) this.cursor = changes.version;
    return pending;
  }
  async sync(force = true) {
    const { client, busy } = this.state;
    if (!client) return;
    if (busy) {
      this.retry ||= force;
      return;
    }
    this.update({ busy: true, error: undefined });
    try {
      const pending = await this.pull(client, force);
      if (client === this.session.current()) this.update({ pending, last: Date.now() });
    } catch (e) {
      if (client === this.session.current()) this.update({ error: describeError(e) });
    } finally {
      if (client === this.session.current()) {
        this.update({ busy: false });
        if (this.retry) {
          this.retry = false;
          this.background(this.sync());
        }
      }
    }
  }
  async relink(id: string, next: Paper) {
    const target = next.source;
    if (target.kind !== 'zotero' || target.referenceOnly) throw new Error('Select a PDF attachment');
    const papers = await this.store.list();
    if (
      papers.some(
        (p) =>
          p.id !== id &&
          p.scope === next.scope &&
          p.source.kind === 'zotero' &&
          p.source.account === target.account &&
          p.source.attachmentKey === target.attachmentKey,
      )
    )
      throw new Error('This PDF is already linked. Open or restore that paper.');
    return this.change(id, (state) => relinkResearch(state, next));
  }
  readQueue = (id: string) => this.repo.readQueue(id);
  change = async (id: string, edit: (state: Research) => Research) => {
    const next = await this.repo.change(id, edit);
    this.update({});
    if (next.queue.length) this.background(this.sync());
    return next.paper;
  };
  start() {
    if (typeof BroadcastChannel !== 'undefined') {
      this.channel = new BroadcastChannel('writer-zotero-connection');
      this.channel.onmessage = (event) => {
        if (event.data === 'stop') this.background(this.disconnect(false));
      };
    }
    const refresh = () => {
      if (!document.hidden) this.background(this.sync(false));
    };
    const online = () => {
      if (this.state.client) this.background(this.sync());
      else this.background(this.connect());
    };
    window.addEventListener('online', online);
    document.addEventListener('visibilitychange', refresh);
    const timer = setInterval(refresh, 60000);
    this.background(this.connect());
    return () => {
      clearInterval(timer);
      this.channel?.close();
      this.channel = undefined;
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('online', online);
      this.generation++;
      this.session.stop();
    };
  }
}
