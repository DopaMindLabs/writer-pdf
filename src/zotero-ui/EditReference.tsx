import { useState } from 'react';
import type { Fields, Item } from '@dopamindlabs/writer-pdf/library';
import type { Client } from '@dopamindlabs/writer-pdf/zotero';
import { Action } from './Action.js';
import { ReferenceForm } from './ReferenceForm.js';

interface Props {
  readonly item: Item;
  readonly client?: Client;
  readonly save: (patch: Fields) => void;
  /** The details can still be read. */
  readonly disabled: boolean;
}

export const EditReference = ({ disabled, ...form }: Props) => {
  const [open, show] = useState(false);
  return (
    <div>
      <Action
        aria-expanded={open}
        onClick={() => {
          show(!open);
        }}
      >
        Edit reference
      </Action>
      {open && (
        <fieldset disabled={disabled}>
          <ReferenceForm {...form} />
        </fieldset>
      )}
    </div>
  );
};
