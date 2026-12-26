import { SearchField } from '@dopamindlabs/writer-ui/SearchField';
import { Select } from '@dopamindlabs/writer-ui/Select';
import { Toggle } from './Toggle.js';
import type { useFilters } from './useFilters.js';

interface Props extends ReturnType<typeof useFilters> {
  /** Leave out where papers are only picked, not added. */
  readonly fresh?: { readonly on: boolean; readonly set: (on: boolean) => void };
}

export const BrowserFilters = ({ change, term, type, params, collections, fresh }: Props) => (
  <form
    className="flex flex-wrap items-center gap-x-4 gap-y-2 pb-2"
    onSubmit={(e) => {
      e.preventDefault();
      change({ query: term });
    }}
  >
    <SearchField
      aria-label="Search Zotero"
      placeholder="Search Zotero"
      clearLabel="Clear search"
      value={term}
      className="h-8 max-w-94 min-w-48 flex-1 border bg-paper pl-2.5 pointer-coarse:h-11 [&_input]:min-w-0 [&_input]:text-control [&_input]:placeholder:text-ink-3"
      onChange={(e) => {
        type(e.target.value);
      }}
      onClear={() => {
        type('');
        change({ query: '' });
      }}
    />
    <Select
      aria-label="Zotero collection"
      value={params.collection}
      options={[
        { value: '', label: 'All collections' },
        ...collections.map((c) => ({ value: c.key, label: c.name })),
      ]}
      className="h-8 w-50 pointer-coarse:h-11 [&_select]:cursor-pointer [&_select]:text-control"
      onChange={(e) => {
        change({ collection: e.target.value });
      }}
    />
    {fresh && (
      <div role="group" aria-label="Show" className="ml-auto flex gap-1.5">
        <Toggle
          on={!fresh.on}
          label="All"
          onPress={() => {
            fresh.set(false);
          }}
        />
        <Toggle
          on={fresh.on}
          label="Not added yet"
          onPress={() => {
            fresh.set(true);
          }}
        />
      </div>
    )}
  </form>
);
