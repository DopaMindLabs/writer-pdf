import type { Reading } from './reader.types';
import { useState } from 'react';
import { search } from '@dopamindlabs/writer-pdf/search';
import { SearchField } from '@/ui/SearchField';
import { FindResults } from '@/reading/FindResults';

export const FindPanel = ({ view, opened }: Reading) => {
  const [query, searchFor] = useState('');
  const [current, select] = useState(0);
  const results = search(opened.scan.index, query).map((r, i) => ({ text: r.excerpt, id: String(i), page: r.page }));
  return (
    <>
      <SearchField
        label="Find text"
        value={query}
        onChange={(text) => {
          searchFor(text);
          select(0);
        }}
      />
      <FindResults
        {...{ query, current, results }}
        onCurrentChange={(i) => {
          select(i);
          view.go(results[i].page);
        }}
      />
    </>
  );
};
