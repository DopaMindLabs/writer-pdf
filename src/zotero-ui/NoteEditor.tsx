import { useState } from 'react';
import { Action } from './Action.js';
import { Field } from './Field.js';
import { noteHtml } from './noteHtml.js';

interface Props {
  readonly note: string;
  readonly onSave: (note: string) => void;
  readonly onCancel: () => void;
}

export const NoteEditor = ({ note, onSave, onCancel }: Props) => {
  const [text, set] = useState(note);
  return (
    <div className="py-2">
      <Field long label="Note (HTML)" value={text} onChange={set} />
      <div className="flex justify-end gap-2.5 pt-2.5">
        <Action onClick={onCancel}>Cancel</Action>
        <Action
          kind="primary"
          disabled={!text.trim()}
          onClick={() => {
            onSave(noteHtml(text));
          }}
        >
          Save note
        </Action>
      </div>
    </div>
  );
};
