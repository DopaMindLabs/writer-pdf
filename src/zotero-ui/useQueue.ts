import { useState, useEffect } from 'react';
import { describeError, type Operation } from '@dopamindlabs/writer-pdf/zotero';
import type { Props } from './paperDetails.types.js';
import { useConnection } from './useConnection.js';

interface QueueState {
  readonly id: string;
  readonly ops?: Operation[];
  readonly error?: string;
}

export const useQueue = ({ paper, controller }: Props) => {
  const { client, revision } = useConnection(controller);
  const [result, set] = useState<QueueState>();
  const { id, source } = paper;
  useEffect(() => {
    if (source.kind === 'local') return;
    let live = true;
    controller.readQueue(id)
      .then((ops) => {
        if (live) set({ id, ops });
      })
      .catch((error: unknown) => {
        if (live) set({ id, error: describeError(error) });
      });
    return () => {
      live = false;
    };
  }, [id, source.kind, controller, revision]);
  return { client, ...(result?.id === id ? result : {}) };
};
