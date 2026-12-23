import { type Client, browse } from '@dopamindlabs/writer-pdf/zotero';
import { useCollections } from './useCollections.js';
import { useState, useEffect } from 'react';
import type { Item } from '@dopamindlabs/writer-pdf/library';

export const useFilters = (client: Client) => {
  const collections = useCollections(client);
  const [term, type] = useState('');
  const [params, filter] = useState({ query: '', start: 0, collection: '' });
  const [entries, set] = useState<Item[]>();
  const [error, fail] = useState(false);
  useEffect(() => {
    let live = true;
    void browse(client, params)
      .then((list) => {
        if (live) set(list.filter((i) => !i.deleted && !['note', 'annotation'].includes(i.itemType)));
      })
      .catch(() => {
        if (live) fail(true);
      });
    return () => {
      live = false;
    };
  }, [client, params]);
  const change = (patch: Partial<typeof params>) => {
    set(undefined);
    fail(false);
    filter({ ...params, start: 0, ...patch });
  };
  return { params, term, type, collections, change, error, entries };
};
