import { useState } from 'react';
import type { Fields, Item } from '@dopamindlabs/writer-pdf/library';
import type { Client } from '@dopamindlabs/writer-pdf/zotero';
import { ActionButton } from './ActionButton.js';
import { ReferenceForm } from './ReferenceForm.js';

interface Props {
  readonly item: Item;
  readonly client?: Client;
  readonly save: (patch: Fields) => void;
  readonly disabled: boolean;
}

export const EditReference = ({ disabled, ...form }: Props) => {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <ActionButton
        aria-expanded={open}
        onClick={() => {
          setOpen(!open);
        }}
      >
        Edit reference
      </ActionButton>
      {open && (
        <fieldset disabled={disabled}>
          <ReferenceForm {...form} />
        </fieldset>
      )}
    </div>
  );
};
