import { useState } from 'react';
import { ActionButton } from './ActionButton.js';
import { Field } from './Field.js';
import { noteHtml } from './noteHtml.js';

interface Props {
  readonly note: string;
  readonly onSave: (note: string) => void;
  readonly onCancel: () => void;
}

export const NoteEditor = ({ note, onSave, onCancel }: Props) => {
  const [text, setText] = useState(note);
  return (
    <div className="py-2">
      <Field multiline label="Note (HTML)" value={text} onChange={setText} />
      <div className="flex justify-end gap-2.5 pt-2.5">
        <ActionButton onClick={onCancel}>Cancel</ActionButton>
        <ActionButton
          kind="primary"
          disabled={!text.trim()}
          onClick={() => {
            onSave(noteHtml(text));
          }}
        >
          Save note
        </ActionButton>
      </div>
    </div>
  );
};
