import type { Item, Fields } from '@dopamindlabs/writer-pdf/library';
import type { Client } from '@dopamindlabs/writer-pdf/zotero';
import { useState } from 'react';
import { useCollections } from './useCollections.js';
import { ActionButton } from './ActionButton.js';
import { CollectionChoice } from './CollectionChoice.js';
import { Creators } from './Creators.js';
import { ErrorMessage } from './ErrorMessage.js';
import { ReferenceFields } from './ReferenceFields.js';
import { TagField } from './TagField.js';

interface Props {
  readonly item: Item;
  readonly client?: Client;
  readonly save: (patch: Fields) => void;
}

export const ReferenceForm = ({ item, client, save }: Props) => {
  const [patch, set] = useState<Fields>({});
  const { collections, collectionError } = useCollections(client);
  return (
    <form
      className="zotero flex flex-col gap-4 py-3"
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
      <TagField
        tags={patch.tags ?? item.tags ?? []}
        onChange={(tags) => {
          set({ ...patch, tags });
        }}
      />
      <ErrorMessage message={collectionError} />
      <CollectionChoice
        collections={collections}
        chosen={patch.collections ?? item.collections ?? []}
        onChange={(chosen) => {
          set({ ...patch, collections: chosen });
        }}
      />
      <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2">
        {client && (
          <p className="mr-auto text-control text-ink-2">
            Changes show everywhere this paper is used in Zotero.
          </p>
        )}
        <ActionButton kind="primary" type="submit" disabled={!Object.keys(patch).length}>
          Save reference
        </ActionButton>
      </div>
    </form>
  );
};
