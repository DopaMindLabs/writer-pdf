import type { Props } from './browser.types.js';
import { useFilters } from './useFilters.js';
import { BrowserFilters } from './BrowserFilters.js';
import { BrowserEntry } from './BrowserEntry.js';

export const ZoteroBrowser = (props: Props) => {
  const filters = useFilters(props.client);
  const { error, entries, params, change } = filters;
  return (
    <section className="zotero" aria-label="Choose from Zotero">
      {filters.collectionError && <p role="alert">{filters.collectionError}</p>}
      <BrowserFilters {...filters} />
      {error ? (
        <p role="alert">Could not read the library. Check your connection and permissions.</p>
      ) : (
        !entries && <p role="status">Loading…</p>
      )}
      {entries?.length === 0 && <p>No papers found.</p>}
      <ul>
        {entries?.map((entry) => (
          <BrowserEntry key={entry.key} {...{ entry, props }} />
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
