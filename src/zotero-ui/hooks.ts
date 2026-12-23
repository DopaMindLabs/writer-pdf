import { useEffect, useState, useSyncExternalStore } from 'react';
import {
  describeError,
  listCollections,
  type Collection,
  type Client,
  type ResearchController,
} from '@dopamindlabs/writer-pdf/zotero';

export const useConnection = (controller: ResearchController) =>
  useSyncExternalStore(controller.subscribe, controller.status, controller.status);
export const useTask = () => {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const run = (task: () => Promise<unknown>) => {
    setBusy(true);
    setError('');
    void task()
      .catch((e: unknown) => {
        setError(describeError(e));
      })
      .finally(() => {
        setBusy(false);
      });
  };
  return { run, error, busy };
};
const getCollections = async (client: Client) => {
  const all: Collection[] = [];
  for (let i = 0; i < 1000; i++) {
    const next = await listCollections(client, 100 * i);
    all.push(...next);
    if (next.length < 100) break;
  }
  return all;
};
export const useCollections = (client?: Client) => {
  const [data, set] = useState<Collection[]>([]);
  useEffect(() => {
    let live = true;
    if (client)
      void getCollections(client)
        .then((items) => {
          if (live) set(items);
        })
        .catch(() => {
          if (live) set([]);
        });
    return () => {
      live = false;
    };
  }, [client]);
  return client ? data : [];
};
