import { useState } from 'react';
import { finishSignIn, launchSignIn, startSignIn } from '@dopamindlabs/writer-pdf/zotero';
import type { Props } from './connection.types.js';
import { useTask } from './useTask.js';

export const useSignIn = ({ endpoint, controller }: Props) => {
  const [session, setSession] = useState<Awaited<ReturnType<typeof startSignIn>>>();
  const [code, setCode] = useState('');
  const { run, error, busy } = useTask();
  const begin = async () => {
    const reply = await startSignIn(endpoint);
    setSession(reply);
    await launchSignIn(reply.url);
  };
  const cancel = () => {
    setSession(undefined);
    setCode('');
  };
  const finish = async () => {
    if (!session) return;
    const apiKey = await finishSignIn(endpoint, session.ticket, code);
    cancel();
    await controller.connect({ mode: 'cloud', apiKey });
  };
  const paste = () => {
    navigator.clipboard.readText().then(
      (text) => {
        setCode(text.trim());
      },
      // The browser refused clipboard access. The code can still be typed.
      () => undefined,
    );
  };
  return { run, error, busy, begin, finish, paste, session, code, setCode, cancel };
};
