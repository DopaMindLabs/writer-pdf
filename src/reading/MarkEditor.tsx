import type { Mark } from '@dopamindlabs/writer-pdf/library';
import { type Book, controller } from '@/library';
import { useState } from 'react';
import { useTask } from '@dopamindlabs/writer-pdf/zotero-ui';
import { saveMark, deleteMark } from '@dopamindlabs/writer-pdf/zotero';

const useEditor = (mark: Mark, book: Book) => {
  const [note, set] = useState(mark.note ?? '');
  const [tags, tag] = useState(mark.tags?.join(', ') ?? '');
  const [color, tint] = useState(mark.color);
  const { error, run } = useTask();
  const save = () =>
    controller.change(book.paper.id, (s) =>
      saveMark(s, {
        ...mark,
        note,
        color,
        tags: tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      }),
    );
  const remove = () => {
    if (mark.remoteKey && !window.confirm('Delete this annotation from Zotero? You can recover it for 30 days.'))
      return;
    run(() => controller.change(book.paper.id, (s) => deleteMark(s, mark, true)));
  };
  return { note, set, tags, tag, color, tint, save, remove, error, run };
};

export const MarkEditor = ({ mark, book }: { readonly mark: Mark; readonly book: Book }) => {
  const { note, set, tags, tag, color, tint, save, remove, error, run } = useEditor(mark, book);
  return (
    <section className="controls">
      <label>
        Comment
        <textarea
          value={note}
          onChange={(e) => {
            set(e.target.value);
          }}
        />
      </label>
      <label>
        Tags
        <input
          value={tags}
          onChange={(e) => {
            tag(e.target.value);
          }}
        />
      </label>
      <label>
        Colour
        <input
          type="color"
          value={color}
          onChange={(e) => {
            tint(e.target.value);
          }}
        />
      </label>
      <button
        onClick={() => {
          run(save);
        }}
      >
        Save comment
      </button>
      <button onClick={remove} aria-label="Remove highlight">
        Remove highlight
      </button>
      {error && <p role="alert">{error}</p>}
    </section>
  );
};
