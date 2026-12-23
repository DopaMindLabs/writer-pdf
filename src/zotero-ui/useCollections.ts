import { useEffect, useState } from 'react';
import { listCollections, type Collection, type Client } from '@dopamindlabs/writer-pdf/zotero';

const getCollections = async (client: Client) => {
  const all: Collection[] = [];
  for (let i = 0; i < 1000; i++) {
    const next = await listCollections(client, 100 * i);
    all.push(...next);
    if (next.length < 100) return all;
  }
  throw new Error('Too many Zotero collections to display.');
};

interface CollectionResult {
  readonly client: Client;
  readonly collections: Collection[];
  readonly collectionError?: string;
}

export const useCollections = (client?: Client) => {
  const [result, set] = useState<CollectionResult>();
  useEffect(() => {
    if (!client) return;
    let live = true;
    getCollections(client)
      .then((collections) => {
        if (live) set({ client, collections });
      })
      .catch(() => {
        if (live) set({ client, collections: [], collectionError: 'Could not load Zotero collections.' });
      });
    return () => {
      live = false;
    };
  }, [client]);
  const current = result?.client === client ? result : undefined;
  return { collections: current?.collections ?? [], collectionError: current?.collectionError };
};
