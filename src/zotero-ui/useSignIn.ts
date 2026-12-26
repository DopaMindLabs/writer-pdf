import { useState } from 'react';
import { finishSignIn, launchSignIn, startSignIn } from '@dopamindlabs/writer-pdf/zotero';
import type { Props } from './connection.types.js';
import { useTask } from './useTask.js';

export const useSignIn = ({ endpoint, controller }: Props) => {
  const [session, set] = useState<Awaited<ReturnType<typeof startSignIn>>>();
  const [code, enter] = useState('');
  const { run, error, busy } = useTask();
  const begin = async () => {
    const reply = await startSignIn(endpoint);
    set(reply);
    await launchSignIn(reply.url);
  };
  const cancel = () => {
    set(undefined);
    enter('');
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
        enter(text.trim());
      },
      // The person said no to reading the clipboard. The field is still there to type in.
      () => undefined,
    );
  };
  return { run, error, busy, begin, finish, paste, session, code, enter, cancel };
};
