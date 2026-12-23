import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

test('opt-in linking, opening on demand, two-way edits, removal and disconnection', async ({ page, context }) => {
  test.setTimeout(110000);
  const origin = 'https://reader.test';
  const api = 'https://api.zotero.org';
  const storage = 'https://files.zotero.org/sample.pdf';
  const ref = {
    itemType: 'journalArticle',
    key: 'ABCDEF23',
    title: 'Field notes',
    version: 2,
    creators: [],
    tags: [],
    collections: [],
  };
  const file = {
    itemType: 'attachment',
    key: 'CDEFGH23',
    parentItem: ref.key,
    title: 'Paper',
    filename: 'paper.pdf',
    contentType: 'application/pdf',
    version: 3,
  };
  const note = { itemType: 'note', key: 'BDEFGH23', parentItem: ref.key, note: '<p>First note</p>', version: 4 };
  let missing = false;
  let downloads = 0;
  let requests = 0;
  const writes: string[] = [];
  await context.route('https://www.zotero.org/**', (r) => r.fulfill({ body: 'Test authorisation' }));
  await page.route(origin + '/**', async (r) => {
    const url = new URL(r.request().url());
    if (url.pathname === '/api/zotero') {
      const input = r.request().postDataJSON();
      return r.fulfill({
        json:
          input.action === 'start'
            ? { url: 'https://www.zotero.org/oauth/authorize?oauth_token=test', ticket: 'test' }
            : { apiKey: 'mock' },
      });
    }
    const response = await page.request.get('http://127.0.0.1:4173' + url.pathname);
    return r.fulfill({ response });
  });
  await page.route(storage, async (r) => {
    expect(r.request().headers()['zotero-api-key']).toBeUndefined();
    downloads++;
    await r.fulfill({
      body: readFileSync('tests/fixtures/two-page.pdf'),
      contentType: 'application/pdf',
      headers: { 'Access-Control-Allow-Origin': origin },
    });
  });
  await page.route(api + '/**', async (r) => {
    const url = new URL(r.request().url());
    const method = r.request().method();
    const headers = {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Headers': '*',
      'Access-Control-Allow-Methods': 'GET,POST,PATCH,DELETE',
      'Access-Control-Expose-Headers': 'Last-Modified-Version',
      'Last-Modified-Version': '8',
    };
    const reply = (json: unknown) => r.fulfill({ headers, json });
    if (method === 'OPTIONS') return r.fulfill({ status: 204, headers });
    requests++;
    if (method !== 'GET') writes.push(method);
    if (url.pathname === '/keys/current')
      return reply({ userID: 42, access: { user: { library: true, notes: true, write: true, files: true } } });
    const route = url.pathname.replace('/users/42/', '');
    if (route === 'collections') return reply([]);
    if (route === 'items/top') return reply([{ data: ref }]);
    if (route === 'items/' + ref.key + '/children') return reply([{ data: note }, { data: file }]);
    if (route === 'items/' + file.key + '/children') return reply([]);
    if (route === 'items/' + file.key + '/file/view/url') return r.fulfill({ headers, body: storage });
    if (route === 'items/' + file.key && missing) return r.fulfill({ headers, status: 404 });
    if (route === 'items/' + file.key) return reply({ data: file });
    if (route === 'items/' + ref.key) {
      if (method === 'PATCH') {
        Object.assign(ref, r.request().postDataJSON());
        ref.version++;
        return r.fulfill({ status: 204, headers });
      }
      return reply({ data: ref });
    }
    if (route === 'items') return reply({ [ref.key]: ref.version });
    if (route === 'deleted') return reply({ items: missing ? [file.key] : [] });
    return r.fulfill({ status: 400, headers });
  });
  const click = (name: string) => page.getByRole('button', { name, exact: true }).click();
  const settings = async () => {
    await click('Settings');
    await click('Zotero');
  };
  await page.goto(origin);
  await settings();
  expect(requests).toBe(0);
  const popup = page.waitForEvent('popup');
  await click('Connect with Zotero');
  await (await popup).close();
  await page.getByLabel('Temporary code').fill('mock');
  await click('Finish connecting');
  await expect(page.getByText('Personal library', { exact: false }).first()).toBeVisible();
  await click('Back to library');
  await click('Zotero');
  await click('Show attachments');
  await click('Link paper.pdf');
  await expect(page.getByRole('button', { name: 'More for Field notes' })).toBeVisible();
  expect(downloads).toBe(0);
  await page.getByRole('button', { name: /^Field notes/ }).click();
  await expect(page.getByText('Page one of the fixture.')).toBeVisible();
  expect(downloads).toBe(1);
  const keys = await page.evaluate(
    () =>
      new Promise<IDBValidKey[]>((resolve, reject) => {
        const db = indexedDB.open('writer-pdf-library');
        db.onsuccess = () => {
          const keys = db.result.transaction('books').objectStore('books').getAllKeys();
          keys.onsuccess = () => {
            resolve(keys.result);
            db.result.close();
          };
          keys.onerror = reject;
        };
        db.onerror = reject;
      }),
  );
  expect(keys).toHaveLength(1);
  expect(String(keys[0])).not.toContain('file/');
  await click('Library');
  await click('Zotero · active');
  await page.getByText('Edit reference', { exact: true }).click();
  await page.getByRole('textbox', { name: 'Title', exact: true }).fill('Updated reference');
  await click('Save reference');
  await expect.poll(() => ref.title).toBe('Updated reference');
  ref.title = 'Remote change';
  ref.version++;
  await click('Close details');
  await settings();
  await click('Sync now');
  await click('Back to library');
  await expect(page.getByRole('button', { name: 'More for Remote change' })).toBeVisible();
  missing = true;
  await settings();
  await click('Sync now');
  await click('Back to library');
  await click('Zotero · missing');
  await page.getByText('Zotero note', { exact: true }).click();
  await expect(page.getByText('First note', { exact: true })).toBeVisible();
  await click('Close details');
  await click('More for Remote change');
  await click('Remove');
  await click('Undo');
  await expect(page.getByRole('button', { name: 'More for Remote change' })).toBeVisible();
  await settings();
  await click('Disconnect');
  await expect(page.getByRole('button', { name: 'Connect with Zotero' })).toBeVisible();
  const count = requests;
  await page.reload();
  await expect(page.getByRole('button', { name: 'More for Remote change' })).toBeVisible();
  await settings();
  await expect(page.getByRole('button', { name: 'Connect with Zotero' })).toBeVisible();
  expect(requests).toBe(count);
  expect(writes).toEqual(['PATCH']);
});
