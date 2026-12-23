import { useEffect, useState } from 'react';
import { listCollections, type Collection, type Client } from '@dopamindlabs/writer-pdf/zotero';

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
