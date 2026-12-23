import type { useFilters } from './useFilters.js';

export const BrowserFilters = ({ change, term, type, params, collections }: ReturnType<typeof useFilters>) => (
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
