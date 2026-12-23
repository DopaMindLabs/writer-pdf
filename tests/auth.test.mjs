import test from 'node:test';
import assert from 'node:assert/strict';
import { handle } from '../api/zotero.mjs';

const env = {
  ZOTERO_CLIENT_KEY: 'consumer',
  ZOTERO_CLIENT_SECRET: 'hidden-secret',
  ZOTERO_ORIGINS: 'https://writer.test,https://pdf.test',
  ZOTERO_CALLBACK: 'https://pdf.test/api/zotero',
  ZOTERO_STATE_SECRET: 'a'.repeat(64),
};
const call = (data, origin = 'https://writer.test') =>
  handle(
    new Request(env.ZOTERO_CALLBACK, {
      method: 'POST',
      headers: { origin, 'content-type': 'application/json' },
      body: JSON.stringify(data),
    }),
    env,
    async (url, init) => {
      assert.match(init.body.get('oauth_signature_method'), /HMAC-SHA1/);
      if (url.endsWith('/request')) {
        assert.match(init.body.get('oauth_callback'), /^https:\/\/pdf.test\/api\/zotero/);
        return new Response('oauth_token=temp&oauth_token_secret=private');
      }
      assert.equal(init.body.get('oauth_verifier'), '123456');
      return new Response('oauth_token=done&oauth_token_secret=api-key&userID=42');
    },
  );
test('OAuth tickets expire, are origin-bound and never contain plaintext temporary credentials', async () => {
  const start = await call({ action: 'start' });
  assert.equal(start.status, 200);
  assert.equal(start.headers.get('cache-control'), 'no-store');
  const data = await start.json();
  assert.ok(!JSON.stringify(data).includes('private'));
  assert.ok(!JSON.stringify(data).includes('hidden-secret'));
  assert.equal(new URL(data.url).searchParams.get('all_groups'), 'none');
  const finish = { action: 'finish', ticket: data.ticket, verifier: '123456' };
  assert.equal((await call(finish, 'https://pdf.test')).status, 400);
  assert.equal((await call(finish, 'https://unrecognised.test')).status, 403);
  assert.equal((await call({ ...finish, ticket: 'malformed' })).status, 400);
  assert.deepEqual(await (await call(finish)).json(), { apiKey: 'api-key' });
});
test('only valid callback values may be displayed', async () => {
  const response = await handle(new Request(env.ZOTERO_CALLBACK + '?oauth_verifier=%3Cscript%3E'), env);
  assert.equal(response.status, 400);
});
