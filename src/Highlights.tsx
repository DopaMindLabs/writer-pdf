import { useState } from 'react';
import { deleteMark, saveMark } from '@dopamindlabs/writer-pdf/zotero';
import type { Mark } from '@dopamindlabs/writer-pdf/library';
import { useConnection, useTask } from '@dopamindlabs/writer-pdf/zotero-ui';
import { HighlightList } from '@/reading/HighlightList';
import { tone } from '@/reading/colours';
import { controller, marksFor, type Book } from './library';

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
    if (mark.remoteKey && !window.confirm('Delete this annotation from Zotero? You can recover it for 30 days.')) return;
    run(() => controller.change(book.paper.id, (s) => deleteMark(s, mark, true)));
  };
  return { note, set, tags, tag, color, tint, save, remove, error, run };
};
export const MarkEditor = ({ mark, book }: { mark: Mark; book: Book }) => {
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
export const Highlights = ({ book, go }: { book: Book; go?: (n: number) => void }) => {
  const { client } = useConnection(controller);
  const marks = marksFor(book);
  const [id, select] = useState('');
  const current = marks.find((m) => m.id === id) ?? marks.at(-1);
  const source = book.paper.source;
  const editable =
    current &&
    (!current.remoteKey ||
      (source.kind === 'zotero' &&
        client?.permissions.write &&
        client.account === source.account &&
        book.paper.records.some((i) => i.key === current.remoteKey && !i.annotationIsExternal)));
  const highlights = marks.map((m) => ({
    id: m.id,
    text: m.quote || m.kind,
    page: m.page,
    colour: tone(m.color),
    note: m.note,
  }));
  return (
    <div>
      <HighlightList
        highlights={highlights}
        onOpen={(key) => {
          select(key);
          const mark = marks.find((m) => m.id === key);
          if (mark) go?.(mark.page);
        }}
      />
      {current && editable && book.paper.state === 'active' && <MarkEditor key={current.id} book={book} mark={current} />}
    </div>
  );
};
