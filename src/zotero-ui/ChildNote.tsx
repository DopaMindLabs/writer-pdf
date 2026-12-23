import type { Item } from '@dopamindlabs/writer-pdf/library';
import { useState } from 'react';
import { html } from './noteHtml.js';

export const ChildNote = ({
  item,
  change,
}: {
  readonly item?: Item;
  readonly change: (note: string | null) => void;
}) => {
  const [note, set] = useState(item?.note ?? '');
  return (
    <details>
      <summary>{item ? 'Zotero note' : 'Add Zotero note'}</summary>
      {item && <div dangerouslySetInnerHTML={{ __html: html(item.note ?? '') }} />}
      <textarea
        aria-label="Note (HTML)"
        value={note}
        onChange={(e) => {
          set(e.target.value);
        }}
      />
      <button
        type="button"
        disabled={!note.trim()}
        onClick={() => {
          change(html(note));
        }}
      >
        Save note
      </button>
      {item && (
        <button
          type="button"
          onClick={() => {
            if (window.confirm('Delete this note from Zotero? You can recover it for 30 days.')) change(null);
          }}
        >
          Delete note
        </button>
      )}
    </details>
  );
};
