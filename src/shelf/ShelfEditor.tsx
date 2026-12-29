import { LabelledField } from '@/ui/LabelledField';
import { NativeSelect } from '@dopamindlabs/writer-ui/NativeSelect';
import { TextField } from '@dopamindlabs/writer-ui/TextField';
import { TextArea } from '@dopamindlabs/writer-ui/TextArea';
import { type Book, editBook } from '@/library';
import { useTask } from '@dopamindlabs/writer-pdf/zotero-ui';
import { SHELVES } from '@/shelf/shelves';

export const ShelfEditor = ({ book }: { readonly book: Book }) => {
  const { run, error } = useTask();
  const save = (patch: Partial<Pick<Book, 'shelf' | 'tags' | 'collection' | 'privateNote'>>) => {
    run(() => editBook(book.paper.id, (b) => ({ ...b, ...patch })));
  };
  return (
    <>
      <LabelledField label="Status">
        <NativeSelect
          options={SHELVES}
          value={book.shelf}
          onChange={(e) => {
            const shelf = SHELVES.find((s) => s.value === e.target.value);
            if (shelf) save({ shelf: shelf.value });
          }}
        />
      </LabelledField>
      <LabelledField label="Local collection">
        <TextField
          defaultValue={book.collection}
          onBlur={(e) => {
            save({ collection: e.target.value.trim() });
          }}
        />
      </LabelledField>
      <LabelledField label="Local tags">
        <TextField
          defaultValue={book.tags.join(', ')}
          onBlur={(e) => {
            save({
              tags: e.target.value
                .split(',')
                .map((t) => t.trim())
                .filter(Boolean),
            });
          }}
        />
      </LabelledField>
      <LabelledField label="Private notes">
        <TextArea
          rows={2}
          className="mt-1 text-field leading-6"
          defaultValue={book.privateNote}
          onBlur={(e) => {
            save({ privateNote: e.target.value });
          }}
        />
      </LabelledField>
      {error && <p role="alert">{error}</p>}
    </>
  );
};
