import test from 'node:test';
import assert from 'node:assert/strict';
import { ZoteroError, fetchPdf, uploadPdf, uploadPlan, openAttachment } from '@dopamindlabs/writer-pdf/zotero';

const item = {
  key: 'ABCDEFGH',
  itemType: 'attachment',
  version: 2,
  filename: 'File.pdf',
  contentType: 'application/pdf',
};
const source = { kind: 'zotero', account: '42', attachmentKey: item.key };
const url = 'https://zoterofilestorage.s3.amazonaws.com/file';
const pdf = new File(['%PDF-test'], 'File.pdf');
const client = {
  account: '42',
  server: 'cloud',
  permissions: { files: true, library: true, write: true },
  request: async () => new Response(url),
};
test('a PDF download never forwards account credentials or persists a signed url', async () => {
  const file = await fetchPdf(client, source, {
    fetch: async (target, options) => {
      assert.equal(target, url);
      assert.equal(options.headers, undefined);
      assert.equal(options.cache, 'no-store');
      return new Response(pdf);
    },
  });
  assert.equal(await file.text(), '%PDF-test');
  await assert.rejects(
    fetchPdf({ ...client, request: async () => new Response('https://other.invalid/file') }, source),
  );
  await assert.rejects(fetchPdf(client, { ...source, account: '8' }));
  const paper = await openAttachment(
    {
      ...client,
      request: async (path) => (path.includes('/children') ? Response.json([]) : Response.json({ data: item })),
    },
    item,
    'space',
  );
  assert.equal(paper.source.attachmentKey, item.key);
  assert.equal(JSON.stringify(paper).includes(url), false);
});
test('upload ticket reuse makes a retry idempotent and verifies its checksum', async () => {
  const plan = await uploadPlan(pdf);
  const sent = [];
  const items = new Map();
  const mock = {
    ...client,
    request: async (path, options) => {
      if (path.endsWith('/file')) return Response.json({ exists: 1 });
      if (path === 'items') {
        const [input] = JSON.parse(options.body);
        sent.push(input);
        const data = { ...input, version: 3 };
        items.set(input.key, data);
        return Response.json({ successful: { 0: { data } }, failed: {} });
      }
      const existing = items.get(path.split('/')[1]);
      if (!existing) return Promise.reject(new ZoteroError(404));
      return Response.json({ data: { ...existing, md5: plan.md5 } });
    },
  };
  const first = await uploadPdf(mock, pdf, plan);
  assert.equal(first.md5, plan.md5);
  await uploadPdf(mock, pdf, plan);
  assert.equal(sent.length, 1);
  await assert.rejects(uploadPdf(mock, new File(['changed'], 'foo.pdf'), plan));
});
test('a lost reference creation response reuses the same parent on retry', async () => {
  const { createReference } = await import('@dopamindlabs/writer-pdf/zotero');
  const key = 'ABCDEFGH';
  const posted = { key, itemType: 'journalArticle', title: 'Paper', version: 4 };
  const retry = {
    ...client,
    request: async (path) => {
      assert.equal(path, 'items/' + key);
      return Response.json({ data: posted });
    },
  };
  assert.deepEqual(
    await createReference(retry, { type: posted.itemType, fields: { title: posted.title }, key }),
    posted,
  );
});
