import { Buffer } from 'node:buffer';
import { createHmac, randomBytes } from 'node:crypto';
import { env } from 'node:process';
import { URLSearchParams, URL } from 'node:url';
import { EncryptJWT, jwtDecrypt } from 'jose';
import OAuth from 'oauth-1.0a';
import { z } from 'zod';

const config = z.object({
  ZOTERO_CLIENT_KEY: z.string().min(1),
  ZOTERO_CLIENT_SECRET: z.string().min(1),
  ZOTERO_ORIGINS: z.string().min(1),
  ZOTERO_CALLBACK: z.url({ protocol: /^https$/ }),
  ZOTERO_STATE_SECRET: z.string().regex(/^[a-f0-9]{64}$/i),
});
const verifier = z.string().regex(/^[\w.-]{1,256}$/);
const action = z.discriminatedUnion('action', [
  z.strictObject({ action: z.literal('start') }),
  z.strictObject({ action: z.literal('finish'), ticket: z.string().max(4096), verifier }),
]);
const access = async (settings, send, path, data, token) => {
  const signer = new OAuth({
    consumer: { key: settings.ZOTERO_CLIENT_KEY, secret: settings.ZOTERO_CLIENT_SECRET },
    signature_method: 'HMAC-SHA1',
    hash_function: (message, key) => createHmac('sha1', key).update(message).digest('base64'),
  });
  signer.getNonce = () => randomBytes(24).toString('hex');
  const url = 'https://www.zotero.org/oauth/' + path;
  const signed = signer.authorize({ url, method: 'POST', data }, token);
  const response = await send(url, {
    method: 'POST',
    body: new URLSearchParams({ ...data, ...signed }),
    signal: globalThis.AbortSignal.timeout(12000),
    redirect: 'error',
    cache: 'no-store',
  });
  if (!response.ok) throw new Error('Zotero declined the exchange');
  const pair = new URLSearchParams(await response.text());
  return {
    key: verifier.parse(pair.get('oauth_token')),
    secret: z.string().min(1).parse(pair.get('oauth_token_secret')),
  };
};
const exchange = async (input, origin, settings, send) => {
  const secret = Buffer.from(settings.ZOTERO_STATE_SECRET, 'hex');
  if (input.action === 'start') {
    const token = await access(settings, send, 'request', { oauth_callback: settings.ZOTERO_CALLBACK });
    const ticket = await new EncryptJWT(token)
      .setAudience(origin)
      .setIssuer('writer-pdf')
      .setIssuedAt()
      .setExpirationTime('10m')
      .setProtectedHeader({ alg: 'dir', enc: 'A256GCM' })
      .encrypt(secret);
    const url = new URL('https://www.zotero.org/oauth/authorize');
    url.search = new URLSearchParams({
      oauth_token: token.key,
      library_access: '1',
      notes_access: '1',
      write_access: '1',
      all_groups: 'none',
    }).toString();
    return { ticket, url: url.href };
  }
  const { payload } = await jwtDecrypt(input.ticket, secret, {
    audience: origin,
    issuer: 'writer-pdf',
    keyManagementAlgorithms: ['dir'],
    contentEncryptionAlgorithms: ['A256GCM'],
  });
  const token = z.object({ key: verifier, secret: z.string().min(1) }).parse(payload);
  const result = await access(settings, send, 'access', { oauth_verifier: input.verifier }, token);
  return { apiKey: result.secret };
};
export const handle = async (request, settings = env, send = globalThis.fetch) => {
  const headers = {
    'Cache-Control': 'no-store',
    'Referrer-Policy': 'no-referrer',
    'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
    'X-Content-Type-Options': 'nosniff',
    Vary: 'Origin',
  };
  const respond = (message, status) => new globalThis.Response(message, { headers, status });
  const ready = config.safeParse(settings);
  if (!ready.success) return respond('Zotero authorisation is not configured.', 503);
  if (request.method === 'GET') {
    const code = verifier.safeParse(new URL(request.url).searchParams.get('oauth_verifier'));
    if (!code.success) return respond('Authorisation cancelled or invalid.', 400);
    return respond('Copy this one-time code into the app that opened Zotero.\n\n' + code.data, 200);
  }
  const origin = request.headers.get('origin');
  if (
    !origin ||
    !ready.data.ZOTERO_ORIGINS.split(',')
      .map((s) => s.trim())
      .includes(origin)
  )
    return respond('Origin denied', 403);
  headers['Access-Control-Allow-Origin'] = origin;
  headers['Access-Control-Allow-Headers'] = 'Content-Type';
  headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
  if (request.method === 'OPTIONS') return respond(null, 204);
  if (request.method !== 'POST' || !request.headers.get('content-type')?.startsWith('application/json'))
    return respond('Expected JSON POST', 400);
  try {
    const body = await request.text();
    if (body.length > 5000) return respond('Request too large', 413);
    const data = await exchange(action.parse(JSON.parse(body)), origin, ready.data, send);
    return globalThis.Response.json(data, { headers });
  } catch {
    return respond('Could not authorise. Start again in the app.', 400);
  }
};
export default { fetch: (request) => handle(request) };
