import type { Item, Fields } from '@dopamindlabs/writer-pdf/library';
import type { Client } from '@dopamindlabs/writer-pdf/zotero';
import { useState } from 'react';
import { useCollections } from './useCollections.js';
import { Creators } from './Creators.js';
import { ReferenceFields } from './ReferenceFields.js';

const tagsOf = (s: string, item: Item) =>
  s
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)
    .map((tag) => item.tags?.find((t) => t.tag === tag) ?? { tag });

export const ReferenceForm = ({
  item,
  client,
  save,
}: {
  readonly item: Item;
  readonly client?: Client;
  readonly save: (patch: Fields) => void;
}) => {
  const [patch, set] = useState<Fields>({});
  const [tags, tag] = useState(item.tags?.map((t) => t.tag).join(', ') ?? '');
  const { collections, collectionError } = useCollections(client);
  const selected = patch.collections ?? item.collections ?? [];
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save(patch);
      }}
    >
      <ReferenceFields item={item} patch={patch} set={set} />
      <Creators
        items={patch.creators ?? item.creators ?? []}
        change={(creators) => {
          set({ ...patch, creators });
        }}
      />
      <label>
        Tags
        <input
          value={tags}
          onChange={(e) => {
            tag(e.target.value);
            set({ ...patch, tags: tagsOf(e.target.value, item) });
          }}
        />
      </label>
      {collectionError && <p role="alert">{collectionError}</p>}
      {collections.map((c) => (
        <label key={c.key}>
          <input
            type="checkbox"
            checked={selected.includes(c.key)}
            onChange={(e) => {
              set({
                ...patch,
                collections: e.target.checked ? [...selected, c.key] : selected.filter((k) => k !== c.key),
              });
            }}
          />
          {c.name}
        </label>
      ))}
      <button disabled={!Object.keys(patch).length}>Save reference</button>
    </form>
  );
};
