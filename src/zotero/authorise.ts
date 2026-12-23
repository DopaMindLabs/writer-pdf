import { z } from 'zod';

type SignInRequest =
  | { readonly action: 'start' }
  | { readonly action: 'finish'; readonly ticket: string; readonly verifier: string };

const post = async (endpoint: string, body: SignInRequest): Promise<unknown> => {
  const url = new URL(endpoint);
  if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/api/zotero')
    throw new Error('Web sign-in needs a configured HTTPS authorisation service.');
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    cache: 'no-store',
    credentials: 'omit',
    redirect: 'error',
    referrerPolicy: 'no-referrer',
  });
  if (response.status === 503) throw new Error('Zotero sign-in is not configured for this app.');
  if (!response.ok) throw new Error('Could not authorise Zotero. Start again.');
  return response.json();
};
export const startSignIn = async (endpoint: string) => {
  const reply = await post(endpoint, { action: 'start' });
  return z
    .object({ url: z.string().startsWith('https://www.zotero.org/oauth/authorize?'), ticket: z.string().max(4096) })
    .parse(reply);
};
export const finishSignIn = async (endpoint: string, ticket: string, verifier: string) => {
  const reply = await post(endpoint, { action: 'finish', ticket, verifier: verifier.trim() });
  return z.object({ apiKey: z.string().min(1) }).parse(reply).apiKey;
};
