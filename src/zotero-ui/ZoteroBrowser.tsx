import { useState } from 'react';
import type { Item } from '@dopamindlabs/writer-pdf/library';
import type { Props } from './browser.types.js';
import { useFilters } from './useFilters.js';
import { BrowserFilters } from './BrowserFilters.js';
import { BrowserEntry } from './BrowserEntry.js';
import { BrowserPages, PAGE_SIZE } from './BrowserPages.js';
import { ErrorMessage } from './ErrorMessage.js';
import { isInLibrary, isPdf } from './linkedItems.js';

const isShown = (entry: Item, props: Props, onlyNew: boolean) =>
  // Zotero can't attach a file to another file.
  props.onParent ? !isPdf(entry) : !onlyNew || !isInLibrary(entry, props);

export const ZoteroBrowser = (props: Props) => {
  const filters = useFilters(props.client);
  const { error, entries, params, change } = filters;
  const [onlyNew, setOnlyNew] = useState(false);
  const shown = entries?.filter((entry) => isShown(entry, props, onlyNew));
  return (
    <section className="zotero" aria-label="Choose from Zotero">
      <ErrorMessage message={filters.collectionError} />
      <BrowserFilters
        {...filters}
        onlyNew={props.onParent ? undefined : { on: onlyNew, onChange: setOnlyNew }}
      />
      {error ? (
        <ErrorMessage message="Could not read the library. Check your connection and permissions." />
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
