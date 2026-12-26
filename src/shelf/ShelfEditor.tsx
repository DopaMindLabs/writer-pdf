import { Label } from '@dopamindlabs/writer-ui/Label';
import { NativeSelect } from '@dopamindlabs/writer-ui/Select';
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
      <Label weight="regular">
        Status
        <NativeSelect
          options={SHELVES}
          value={book.shelf}
          onChange={(e) => {
            const shelf = SHELVES.find((s) => s.value === e.target.value);
            if (shelf) save({ shelf: shelf.value });
          }}
        />
      </Label>
      <Label weight="regular">
        Local collection
        <TextField
          defaultValue={book.collection}
          onBlur={(e) => {
            save({ collection: e.target.value.trim() });
          }}
        />
      </Label>
      <Label weight="regular">
        Local tags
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
      </Label>
      <Label weight="regular">
        Private notes
        <TextArea
          rows={2}
          className="text-field leading-6"
          defaultValue={book.privateNote}
          onBlur={(e) => {
            save({ privateNote: e.target.value });
          }}
        />
      </Label>
      {error && <p role="alert">{error}</p>}
    </>
  );
};
