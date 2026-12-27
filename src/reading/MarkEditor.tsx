import { LabelledField } from '@/ui/LabelledField';
import { TextField } from '@dopamindlabs/writer-ui/TextField';
import { TextArea } from '@dopamindlabs/writer-ui/TextArea';
import { Button } from '@/ui/Button';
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
    if (
      mark.remoteKey &&
      !window.confirm('Delete this annotation from Zotero? You can recover it for 30 days.')
    )
      return;
    run(() => controller.change(book.paper.id, (s) => deleteMark(s, mark, true)));
  };
  return { note, set, tags, tag, color, tint, save, remove, error, run };
};

export const MarkEditor = ({ mark, book }: { readonly mark: Mark; readonly book: Book }) => {
  const { note, set, tags, tag, color, tint, save, remove, error, run } = useEditor(mark, book);
  return (
    <section>
      <LabelledField label="Comment">
        <TextArea
          rows={2}
          className="mt-1 text-field leading-6"
          value={note}
          onChange={(e) => {
            set(e.target.value);
          }}
        />
      </LabelledField>
      <LabelledField label="Tags">
        <TextField
          value={tags}
          onChange={(e) => {
            tag(e.target.value);
          }}
        />
      </LabelledField>
      <LabelledField label="Colour">
        <input
          type="color"
          className="mt-1 h-8 w-full border border-rule bg-paper p-1"
          value={color}
          onChange={(e) => {
            tint(e.target.value);
          }}
        />
      </LabelledField>
      <Button
        className="my-1 mr-1.5"
        onClick={() => {
          run(save);
        }}
      >
        Save comment
      </Button>
      <Button className="my-1 mr-1.5" onClick={remove} aria-label="Remove highlight">
        Remove highlight
      </Button>
      {error && <p role="alert">{error}</p>}
    </section>
  );
};
