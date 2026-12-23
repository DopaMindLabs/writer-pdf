import type { Props } from './paperDetails.types.js';
import { useConnection } from './useConnection.js';
import { useState, useEffect } from 'react';
import type { Operation } from '@dopamindlabs/writer-pdf/zotero';

export const useQueue = ({ paper, controller }: Props) => {
  const { client, revision } = useConnection(controller);
  const [ops, set] = useState<Operation[]>([]);
  useEffect(() => {
    let live = true;
    void controller.session.vault
      .readQueue(paper.id)
      .then((q) => {
        if (live) set(q);
      })
      .catch(() => {
        if (live) set([]);
      });
    return () => {
      live = false;
    };
  }, [paper.id, controller, revision]);
  return { ops, client };
};
