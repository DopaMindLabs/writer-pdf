import type { Item } from '@dopamindlabs/writer-pdf/library';
import { useState } from 'react';
import {
  DeleteIcon,
  Icon,
  IconButton,
  PencilIcon,
  SquareLibraryIcon,
} from '@dopamindlabs/writer-ui';
import { NoteEditor } from './NoteEditor.js';
import { NoteText } from './NoteText.js';

interface Props {
  readonly item: Item;
  /** Null deletes the note. */
  readonly change: (note: string | null) => void;
}

export const ChildNote = ({ item, change }: Props) => {
  const [editing, setEditing] = useState(false);
  if (editing)
    return (
      <NoteEditor
        note={item.note ?? ''}
        onSave={change}
        onCancel={() => {
          setEditing(false);
        }}
      />
    );
  return (
    <div className="border-b border-rule-s py-3">
      <NoteText note={item.note} />
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-caption text-ink-2">
          <Icon icon={SquareLibraryIcon} size={14} strokeWidth={1.5} className="text-ink-3" />
          Zotero note
        </span>
        <span className="flex">
          <IconButton
            icon={PencilIcon}
            label="Edit note"
            className="disabled:opacity-50"
            onClick={() => {
              setEditing(true);
            }}
          />
          <IconButton
            icon={DeleteIcon}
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
