import { useState } from 'react';
import { Icon } from '@dopamindlabs/writer-ui/icon';
import { Action } from './Action.js';
import { NoteEditor } from './NoteEditor.js';

export const NewNote = ({ onAdd }: { readonly onAdd: (note: string) => void }) => {
  const [writing, write] = useState(false);
  return writing ? (
    <NoteEditor
      note=""
      onSave={onAdd}
      onCancel={() => {
        write(false);
      }}
    />
  ) : (
    <Action
      className="mt-3"
      onClick={() => {
        write(true);
      }}
    >
      <Icon icon="addNote" size={14} strokeWidth={1.5} />
      Add Zotero note
    </Action>
  );
};
