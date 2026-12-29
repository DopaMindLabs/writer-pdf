import { useState } from 'react';
import { Icon, MessageSquarePlusIcon } from '@dopamindlabs/writer-ui';
import { ActionButton } from './ActionButton.js';
import { NoteEditor } from './NoteEditor.js';

export const NewNote = ({ onAdd }: { readonly onAdd: (note: string) => void }) => {
  const [writing, setWriting] = useState(false);
  return writing ? (
    <NoteEditor
      note=""
      onSave={onAdd}
      onCancel={() => {
        setWriting(false);
      }}
    />
  ) : (
    <ActionButton
      className="mt-3"
      onClick={() => {
        setWriting(true);
      }}
    >
      <Icon icon={MessageSquarePlusIcon} size={14} strokeWidth={1.5} />
      Add Zotero note
    </ActionButton>
  );
};
