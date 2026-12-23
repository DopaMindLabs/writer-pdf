import { useState } from 'react';
import { describeError } from '@dopamindlabs/writer-pdf/zotero';

export const useTask = () => {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const run = <Result>(task: () => Promise<Result>) => {
    setBusy(true);
    setError('');
    Promise.resolve()
      .then(task)
      .catch((e: unknown) => {
        setError(describeError(e));
      })
      .finally(() => {
        setBusy(false);
      });
  };
  return { run, error, busy };
};
