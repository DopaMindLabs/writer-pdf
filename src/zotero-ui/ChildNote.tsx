import type { Item } from '@dopamindlabs/writer-pdf/library';
import { useState } from 'react';
import { Icon, IconButton } from '@dopamindlabs/writer-ui/icon';
import { NoteEditor } from './NoteEditor.js';
import { NoteText } from './NoteText.js';

interface Props {
  readonly item: Item;
  /** The new words, or null to delete the note. */
  readonly change: (note: string | null) => void;
}

export const ChildNote = ({ item, change }: Props) => {
  const [editing, edit] = useState(false);
  if (editing)
    return (
      <NoteEditor
        note={item.note ?? ''}
        onSave={change}
        onCancel={() => {
          edit(false);
        }}
      />
    );
  return (
    <div className="border-b border-rule-s py-3">
      <NoteText note={item.note} />
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-caption text-ink-2">
          <Icon icon="zotero" size={14} strokeWidth={1.5} className="text-ink-3" />
          Zotero note
        </span>
        <span className="flex">
          <IconButton
            icon="write"
            label="Edit note"
            className="disabled:opacity-50"
            onClick={() => {
              edit(true);
            }}
          />
          <IconButton
            icon="delete"
            label="Delete note"
            className="disabled:opacity-50"
            onClick={() => {
              if (window.confirm('Delete this note from Zotero? You can recover it for 30 days.'))
                change(null);
            }}
          />
        </span>
      </div>
    </div>
  );
};
