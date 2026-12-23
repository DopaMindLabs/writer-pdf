import test from 'node:test';
import assert from 'node:assert/strict';
import { createPaper, reconcile, removePaper } from '@dopamindlabs/writer-pdf/library';
import {
  connectCloud,
  connectDesktop,
  queueEdit,
  queueDelete,
  syncPaper,
  markToItem,
  itemToMark,
  resolveConflict,
  ResearchController,
  researchStore,
} from '@dopamindlabs/writer-pdf/zotero';

test('disconnect waits for device storage and blocks automatic reconnection until it is clear', async () => {
  const clearing = Promise.withResolvers();
  let resumes = 0;
  const controller = new ResearchController({ list: async () => [] }, {
    disable: () => clearing.promise,
    resume: async () => { resumes++; },
  });
  const done = controller.disconnect();
  assert.equal(controller.status().busy, true);
  assert.equal(controller.status().client, undefined);
  await controller.connect();
  assert.equal(resumes, 0);
  clearing.resolve();
  await done;
  assert.equal(controller.status().busy, false);
  await controller.connect();
  assert.equal(resumes, 1);
});

const source = { kind: 'zotero', account: '42', itemKey: 'ABCDEFGH', attachmentKey: 'BCDEFGHJ' };
const ref = { key: source.itemKey, itemType: 'book', version: 2, title: 'First', tags: [] };
const file = {
  key: source.attachmentKey,
  itemType: 'attachment',
  version: 4,
  parentItem: ref.key,
  contentType: 'application/pdf',
};
const mark = {
  key: 'CDEFGHJK',
  itemType: 'annotation',
  annotationType: 'highlight',
  parentItem: file.key,
  version: 6,
  annotationComment: 'old',
};
const state = () => ({
  paper: reconcile(createPaper({ scope: 's', source, title: 'First' }), { items: [ref, file, mark], deleted: [] }),
  queue: [],
});
const ok = (data, version = 10) => Response.json(data, { headers: { 'Last-Modified-Version': String(version) } });
const service = async (extra = () => null) => {
  const calls = [];
  const data = new Map([ref, file, mark].map((i) => [i.key, i]));
  const client = await connectCloud({
    apiKey: 'key',
    fetch: async (url, init) => {
      assert.equal(new Headers(init.headers).get('Zotero-API-Key'), 'key');
      assert.ok(url.startsWith('https://api.zotero.org/'));
      if (url.endsWith('/keys/current'))
        return ok({ userID: 42, access: { user: { library: true, write: true, notes: true, files: true } } });
      const route = new URL(url).pathname;
      const method = init.method;
      calls.push({ route, method, body: init.body });
      const response = extra({ url, route, method, init, data });
      if (response) return response;
      const key = route.split('/').at(-1);
      if (key === 'children')
        return ok([...data.values()].filter((i) => i.parentItem === route.split('/').at(-2)).map((data) => ({ data })));
      if (key === 'deleted') return ok({ items: [] });
      if (key === 'items' && method === 'GET')
        return ok(Object.fromEntries([...data].map(([key, i]) => [key, i.version])));
      if (method === 'PATCH') {
        const updated = { ...data.get(key), ...JSON.parse(init.body), version: 9 };
        data.set(key, updated);
        return new Response(null, { status: 204 });
      }
      if (method === 'DELETE') {
        data.delete(key);
        return new Response(null, { status: 204 });
      }
      return data.has(key) ? ok({ data: data.get(key) }) : new Response(null, { status: 404 });
    },
  });
  return { calls, client, data };
};
test('unlink never touches the network, even with an outstanding edit', async () => {
  const { calls, client } = await service();
  const draft = queueEdit(state(), mark.key, { annotationComment: 'local' });
  const result = await syncPaper(client, { ...draft, paper: removePaper(draft.paper) });
  assert.equal(calls.length, 0);
  assert.equal(result.queue.length, 1);
});
test('attachment and reference cannot be deleted even through a forged request', async () => {
  const { client, calls } = await service();
  for (const key of [ref.key, file.key]) assert.throws(() => queueDelete(state(), key, true));
  assert.throws(() => queueDelete(state(), mark.key, false));
  const pending = queueDelete(state(), mark.key, true);
  pending.queue[0].key = file.key;
  await syncPaper(client, pending).catch(() => undefined);
  assert.ok(calls.every((c) => c.method === 'GET'));
});
test('confirmed child removal saves a recovery copy', async () => {
  const { client, calls } = await service();
  const synced = await syncPaper(client, queueDelete(state(), mark.key, true));
  assert.equal(synced.paper.trash[0].record.annotationComment, 'old');
  assert.equal(calls.filter((c) => c.method === 'DELETE').length, 1);
});
test('incremental updates preserve remote edits and stop on conflicting fields', async () => {
  const { client, data, calls } = await service();
  const editing = queueEdit(state(), ref.key, { title: 'Ours' });
  data.set(ref.key, { ...ref, version: 8, title: 'Theirs' });
  const conflict = await syncPaper(client, editing);
  assert.equal(conflict.queue[0].conflict.title, 'Theirs');
  assert.ok(calls.every((c) => c.method === 'GET'));
  const result = await syncPaper(client, resolveConflict(conflict, ref.key, 'mine'));
  assert.equal(result.queue.length, 0);
  assert.equal(data.get(ref.key).title, 'Ours');
  assert.deepEqual(JSON.parse(calls.find((c) => c.method === 'PATCH').body), { title: 'Ours' });
});
test('missing parent suspends pending writes and preserves all saved children', async () => {
  const { client, data, calls } = await service();
  data.delete(file.key);
  const result = await syncPaper(client, queueEdit(state(), mark.key, { annotationComment: 'draft' }));
  assert.equal(result.paper.state, 'missing');
  assert.equal(result.queue.length, 1);
  assert.equal(result.paper.records.length, 3);
  assert.ok(calls.every((c) => c.method === 'GET'));
});
test('desktop version identity and API key stay on the desktop', async () => {
  let target;
  const client = await connectDesktop({
    fetch: async (url) => {
      target = url;
      return new Response('{}', { headers: { 'Zotero-Server-ID': 'd1', 'Zotero-API-Version': '3' } });
    },
  });
  assert.equal(client.server, 'd1');
  assert.equal(client.account, 'local-d1');
  assert.equal(target, 'http://127.0.0.1:23119/api/');
});
test('rotated, cropped PDF coordinates round-trip and strike-through stays local', () => {
  const select = {
    id: 'a',
    kind: 'highlight',
    page: 4,
    color: '#ffd400',
    quote: 'Quote',
    createdAt: 1,
    rects: [{ x: 0.1, y: 0.25, w: 0.5, h: 0.25 }],
  };
  for (const rotation of [0, 90, 180, 270]) {
    const frame = { view: [20, 40, 520, 840], rotation };
    const item = markToItem(select, frame, file.key);
    assert.equal(JSON.parse(item.annotationPosition).pageIndex, 3);
    assert.deepEqual(itemToMark({ ...mark, ...item }, frame).rects, select.rects);
    assert.equal(markToItem({ ...select, kind: 'strikethrough' }, frame, file.key), null);
  }
});
test('references without PDFs sync notes but cannot request file bytes', async () => {
  const { client, calls } = await service();
  const { openReference, fetchPdf } = await import('@dopamindlabs/writer-pdf/zotero');
  const paper = await openReference(client, ref, 's');
  assert.equal(paper.records.length, 1);
  assert.equal(paper.source.referenceOnly, true);
  await assert.rejects(fetchPdf(client, paper.source), /attachment/);
  assert.equal(
    calls.some((c) => c.route.includes('/file/')),
    false,
  );
});
test('local annotations survive remote removal and reattachment', async () => {
  const { client, data } = await service();
  const { projectMarks, saveMark } = await import('@dopamindlabs/writer-pdf/zotero');
  const strike = {
    id: 'a',
    kind: 'strikethrough',
    page: 1,
    color: '#ffaaff',
    quote: 'abc',
    rects: [{ x: 0, y: 0, w: 0.5, h: 0.1 }],
    createdAt: 100,
  };
  const next = saveMark(state(), strike, { view: [0, 0, 100, 100], rotation: 0 });
  assert.deepEqual(next.queue, []);
  data.clear();
  const removed = await syncPaper(client, next);
  assert.deepEqual(
    projectMarks(removed.paper, [])
      .map((m) => m.id)
      .sort(),
    [mark.key, strike.id].sort(),
  );
  data.set(file.key, file);
  data.set(ref.key, ref);
  const restored = await syncPaper(client, removed);
  assert.equal(restored.paper.state, 'active');
  assert.equal(projectMarks(restored.paper, []).length, 2);
});
test('a single-use desktop grant is renewed only on the next write', async () => {
  const keys = [];
  let grants = 0;
  const client = await connectDesktop({
    authorise: true,
    fetch: async (url, init) => {
      const headers = { 'Zotero-Server-ID': 'd1', 'Zotero-API-Version': '3' };
      if (url.endsWith('/authorize'))
        return Response.json({ key: 'grant' + String(++grants), remember: false }, { headers });
      if (init.method === 'PATCH') keys.push(new Headers(init.headers).get('Zotero-API-Key'));
      return Response.json({}, { headers });
    },
  });
  await client.request('items/ABCD1234', { method: 'PATCH' });
  await client.request('items/ABCD1234');
  assert.equal(grants, 1);
  await client.request('items/ABCD1234', { method: 'PATCH' });
  assert.deepEqual(keys, ['grant1', 'grant2']);
});
test('a read-only sync cannot overwrite the visible draft', async () => {
  const { client } = await service();
  const draft = queueEdit(state(), mark.key, { annotationComment: 'draft' });
  const result = await syncPaper({ ...client, permissions: { ...client.permissions, write: false } }, draft);
  assert.equal(result.paper.records.find((i) => i.key === mark.key).annotationComment, 'draft');
  assert.equal(result.queue.length, 1);
});
test('a missing note can be kept archived without losing its unsent comment', async () => {
  const { client, data } = await service();
  const draft = queueEdit(state(), mark.key, { annotationComment: 'draft' });
  data.delete(mark.key);
  const result = await syncPaper(client, draft);
  const archive = resolveConflict(result, mark.key, 'remote');
  assert.equal(archive.paper.preserved[0].annotationComment, 'draft');
  assert.equal(archive.queue.length, 0);
});
test('version polling uses the library version, including desktop deletions without a deleted endpoint', async () => {
  const { changesSince } = await import('@dopamindlabs/writer-pdf/zotero');
  const local = {
    server: 'desktop',
    request: async (path) => {
      assert.equal(path, 'items?limit=1&format=keys');
      return new Response('', { headers: { 'Last-Modified-Version': '23' } });
    },
  };
  assert.deepEqual(await changesSince(local, 22), { changed: true, version: 23 });
  assert.deepEqual(await changesSince(local, 23), { changed: false, version: 23 });
  assert.equal((await changesSince({ ...local, request: async () => new Response('') }, 23)).changed, true);
});

const device = (client) => {
  let paper = state().paper;
  const rows = new Map();
  const vault = {
    read: async (name) => structuredClone(rows.get(name)),
    save: async (name, value) => { rows.set(name, structuredClone(value)); },
    clear: async (name) => { rows.delete(name); },
    readQueue: async (id) => (await vault.read('queue/' + id)) ?? [],
    saveQueue: async (id, queue) => vault.save('queue/' + id, queue),
  };
  const host = {
    read: async () => structuredClone(paper),
    write: async (value, expected) => {
      assert.deepEqual(expected, paper);
      paper = structuredClone(value);
    },
  };
  const open = () => researchStore({ vault, current: () => client }, host);
  return { vault, host, open, id: paper.id };
};
const changeTitle = (draft) => queueEdit(draft, ref.key, { title: 'Edited' });

test('device storage failure before a joint edit leaves the host unchanged', async () => {
  const { host, vault, id, open } = device();
  vault.save = async () => { throw new Error('No space'); };
  await assert.rejects(open().change(id, changeTitle), /No space/);
  assert.equal((await host.read(id)).title, 'First');
  assert.deepEqual(await vault.readQueue(id), []);
});

test('interrupted saves recover the pending edit on reopen and send it exactly once', async () => {
  const { client, calls, data } = await service();
  const { host, vault, id, open } = device(client);
  const save = vault.saveQueue;
  vault.saveQueue = async () => { throw new Error('No space'); };
  await assert.rejects(open().change(id, changeTitle), /No space/);
  assert.equal((await host.read(id)).title, 'Edited');
  vault.saveQueue = save;
  const reopened = open();
  assert.equal((await reopened.readQueue(id)).length, 1);
  await reopened.sync(id);
  await open().sync(id);
  assert.equal(data.get(ref.key).title, 'Edited');
  assert.equal(calls.filter((c) => c.method === 'PATCH').length, 1);
  assert.deepEqual(await reopened.readQueue(id), []);
});

test('a rejected host write preserves the previous queue across restarts', async () => {
  const { host, id, open } = device();
  const initial = await open().change(id, (s) => queueEdit(s, mark.key, { annotationComment: 'new' }));
  host.write = async () => { throw new Error('Concurrent edit'); };
  await assert.rejects(open().change(id, changeTitle), /Concurrent edit/);
  assert.equal((await host.read(id)).title, 'First');
  assert.deepEqual(await open().readQueue(id), initial.queue);
});

test('recovery stops on a divergent host record instead of replaying an unrelated edit', async () => {
  const { host, vault, id, open } = device();
  vault.saveQueue = async () => { throw new Error('Write interrupted'); };
  await assert.rejects(open().change(id, changeTitle), /Write interrupted/);
  const current = await host.read(id);
  await host.write({ ...current, title: 'Other edit' }, current);
  await assert.rejects(open().sync(id), /changed/i);
  assert.equal((await host.read(id)).title, 'Other edit');
  assert.deepEqual(await vault.readQueue(id), []);
});

test('recovery after interruption before the host commit discards only the staged edit', async () => {
  const { host, vault, id, open } = device();
  const previous = await open().change(id, (s) => queueEdit(s, mark.key, { annotationComment: 'new' }));
  const clear = vault.clear;
  vault.clear = async () => { throw new Error('Interrupted'); };
  host.write = async () => { throw new Error('No space'); };
  await assert.rejects(open().change(id, changeTitle), /Interrupted/);
  vault.clear = clear;
  assert.deepEqual(await open().readQueue(id), previous.queue);
  assert.equal((await host.read(id)).title, 'First');
});

test('interruption after queue commit still recovers a single pending operation', async () => {
  const { vault, id, open } = device();
  const clear = vault.clear;
  vault.clear = async () => { throw new Error('Interrupted'); };
  await assert.rejects(open().change(id, changeTitle), /Interrupted/);
  vault.clear = clear;
  assert.equal((await open().readQueue(id)).length, 1);
  assert.equal((await open().readQueue(id)).length, 1);
});
