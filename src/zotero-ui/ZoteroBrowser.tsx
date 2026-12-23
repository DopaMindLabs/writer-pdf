import { useEffect, useState } from 'react';
import type { Item, Paper } from '@dopamindlabs/writer-pdf/library';
import { browse, children, openAttachment, openReference, type Client } from '@dopamindlabs/writer-pdf/zotero';
import { useTask, useCollections } from './hooks.js';
interface Props {
  client: Client;
  scope: string;
  onLink: (paper: Paper) => Promise<void>;
  papers: Paper[];
  onParent?: (item: Item) => void;
}
const isPdf = (item: Item) => item.itemType === 'attachment' && item.contentType === 'application/pdf';
const linkAction = (props: Props, busy: boolean, run: ReturnType<typeof useTask>['run']) => {
  const { client, scope, onLink, papers } = props;
  const action = (item: Item) => {
    const added = papers.some(
      (p) =>
        p.state === 'active' &&
        p.scope === scope &&
        p.source.kind === 'zotero' &&
        p.source.account === client.account &&
        p.source.attachmentKey === item.key,
    );
    const link = async () => onLink(await (isPdf(item) ? openAttachment : openReference)(client, item, scope));
    return (
      <button
        key={item.key}
        type="button"
        disabled={added || busy}
        onClick={() => {
          run(link);
        }}
      >
        {added ? 'Linked' : 'Link'} {isPdf(item) ? (item.filename ?? item.title) : 'reference only'}
      </button>
    );
  };
  return action;
};
const Details = ({ entry, props }: { entry: Item; props: Props }) => {
  const { client, onParent } = props;
  const [files, setFiles] = useState<Item[]>();
  const { run, busy, error } = useTask();
  const load = async () => {
    setFiles((await children(client, entry.key)).filter(isPdf));
  };
  const action = linkAction(props, busy, run);
  const authors = entry.creators?.map((c) => c.name ?? c.lastName).join(', ');
  return (
    <li>
      <strong>{entry.title ?? entry.filename}</strong> {authors} {entry.date}
      {isPdf(entry) ? (
        action(entry)
      ) : (
        <>
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              run(load);
            }}
          >
            Show attachments
          </button>
          {onParent && (
            <button
              type="button"
              onClick={() => {
                onParent(entry);
              }}
            >
              Attach here
            </button>
          )}
          {files && (
            <div>
              {!files.length && 'No PDF files'}
              {files.map(action)}
              {action(entry)}
            </div>
          )}
        </>
      )}
      {error && <p role="alert">{error}</p>}
    </li>
  );
};
const useFilters = (client: Client) => {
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
const Filters = ({ change, term, type, params, collections }: ReturnType<typeof useFilters>) => (
  <form
    onSubmit={(e) => {
      e.preventDefault();
      change({ query: term });
    }}
  >
    <input
      type="search"
      aria-label="Search Zotero"
      value={term}
      onChange={(e) => {
        type(e.target.value);
      }}
    />
    <select
      aria-label="Zotero collection"
      value={params.collection}
      onChange={(e) => {
        change({ collection: e.target.value });
      }}
    >
      <option value="">All collections</option>
      {collections.map((c) => (
        <option key={c.key} value={c.key}>
          {c.name}
        </option>
      ))}
    </select>
    <button>Search Zotero</button>
  </form>
);
export const ZoteroBrowser = (props: Props) => {
  const filters = useFilters(props.client);
  const { error, entries, params, change } = filters;
  return (
    <section className="zotero" aria-label="Choose from Zotero">
      <Filters {...filters} />
      {error ? (
        <p role="alert">Could not read the library. Check your connection and permissions.</p>
      ) : (
        !entries && <p role="status">Loading…</p>
      )}
      {entries?.length === 0 && <p>No papers found.</p>}
      <ul>
        {entries?.map((entry) => (
          <Details key={entry.key} {...{ entry, props }} />
        ))}
      </ul>
      {params.start > 0 && (
        <button
          type="button"
          onClick={() => {
            change({ start: params.start - 100 });
          }}
        >
          Previous results
        </button>
      )}
      {entries && entries.length >= 100 && (
        <button
          type="button"
          onClick={() => {
            change({ start: params.start + 100 });
          }}
        >
          Next results
        </button>
      )}
    </section>
  );
};
