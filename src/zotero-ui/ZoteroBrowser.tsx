import { useState } from 'react';
import type { Item } from '@dopamindlabs/writer-pdf/library';
import type { Props } from './browser.types.js';
import { useFilters } from './useFilters.js';
import { BrowserFilters } from './BrowserFilters.js';
import { BrowserEntry } from './BrowserEntry.js';
import { BrowserPages, PAGE_SIZE } from './BrowserPages.js';
import { Problem } from './Problem.js';
import { inLibrary, isPdf } from './linked.js';

const isShown = (entry: Item, props: Props, fresh: boolean) =>
  // A file can't hold another file, so it is no choice for a paper to attach to.
  props.onParent ? !isPdf(entry) : !fresh || !inLibrary(entry, props);

export const ZoteroBrowser = (props: Props) => {
  const filters = useFilters(props.client);
  const { error, entries, params, change } = filters;
  const [fresh, setFresh] = useState(false);
  const shown = entries?.filter((entry) => isShown(entry, props, fresh));
  return (
    <section className="zotero" aria-label="Choose from Zotero">
      <Problem message={filters.collectionError} />
      <BrowserFilters
        {...filters}
        fresh={props.onParent ? undefined : { on: fresh, set: setFresh }}
      />
      {error ? (
        <Problem message="Could not read the library. Check your connection and permissions." />
      ) : (
        !entries && (
          <p role="status" className="py-3 text-control text-ink-2">
            Getting your papers…
          </p>
        )
      )}
      {shown?.length === 0 && (
        <p className="py-6 text-field text-ink-2">
          {params.query ? `Nothing in Zotero for “${params.query}”` : 'No papers here yet'}
        </p>
      )}
      <ul>
        {shown?.map((entry) => (
          <BrowserEntry key={entry.key} {...{ entry, props }} />
        ))}
      </ul>
      {entries && (params.start > 0 || entries.length >= PAGE_SIZE) && (
        <BrowserPages
          start={params.start}
          count={entries.length}
          onStart={(start) => {
            change({ start });
          }}
        />
      )}
    </section>
  );
};
