import type { Fields, Item } from '@dopamindlabs/writer-pdf/library';
import type { Client } from '@dopamindlabs/writer-pdf/zotero';
import { useCollections } from './hooks.js';
import { useState } from 'react';

const labels = {
  title: 'Title',
  date: 'Date',
  publicationTitle: 'Publication',
  volume: 'Volume',
  issue: 'Issue',
  pages: 'Pages',
  publisher: 'Publisher',
  place: 'Place',
  edition: 'Edition',
  DOI: 'DOI',
  ISBN: 'ISBN',
  url: 'URL',
  language: 'Language',
  abstractNote: 'Abstract',
  extra: 'Extra',
};
type Creator = NonNullable<Item['creators']>[number];
const Creators = ({ items, change }: { items: Creator[]; change: (items: Creator[]) => void }) => (
  <fieldset>
    <legend>Creators</legend>
    {items.map((c, i) => (
      <div key={i}>
        {(
          ['creatorType', ...(c.name === undefined ? (['firstName', 'lastName'] as const) : (['name'] as const))] as const
        ).map((field) => (
          <label key={field}>
            {field}
            <input
              value={c[field] ?? ''}
              onChange={(e) => {
                change(items.map((entry, j) => (i === j ? { ...entry, [field]: e.target.value } : entry)));
              }}
            />
          </label>
        ))}
        <button
          type="button"
          onClick={() => {
            change(items.filter((_, j) => i !== j));
          }}
        >
          Remove creator
        </button>
      </div>
    ))}
    <button
      type="button"
      onClick={() => {
        change([...items, { creatorType: 'author', firstName: '', lastName: '' }]);
      }}
    >
      Add author
    </button>
  </fieldset>
);
const tagsOf = (s: string, item: Item) =>
  s
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)
    .map((tag) => item.tags?.find((t) => t.tag === tag) ?? { tag });
const editableFields = (item: Item) =>
  (Object.keys(labels) as (keyof typeof labels)[]).filter(
    (key) => key in item || ['title', 'date', 'url', 'DOI'].includes(key),
  );
export const ReferenceForm = ({ item, client, save }: { item: Item; client?: Client; save: (patch: Fields) => void }) => {
  const [patch, set] = useState<Fields>({});
  const [tags, tag] = useState(item.tags?.map((t) => t.tag).join(', ') ?? '');
  const collections = useCollections(client);
  const selected = patch.collections ?? item.collections ?? [];
  const fields = editableFields(item);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save(patch);
      }}
    >
      {fields.map((key) => (
        <label key={key}>
          {labels[key]}
          <textarea
            rows={1}
            value={patch[key] ?? item[key] ?? ''}
            onChange={(e) => {
              set({ ...patch, [key]: e.target.value });
            }}
          />
        </label>
      ))}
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
