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
      <label>
        Status
        <select
          value={book.shelf}
          onChange={(e) => {
            const shelf = SHELVES.find((s) => s.value === e.target.value);
            if (shelf) save({ shelf: shelf.value });
          }}
        >
          {SHELVES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </label>
      <label>
        Local collection
        <input
          defaultValue={book.collection}
          onBlur={(e) => {
            save({ collection: e.target.value.trim() });
          }}
        />
      </label>
      <label>
        Local tags
        <input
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
      </label>
      <label>
        Private notes
        <textarea
          defaultValue={book.privateNote}
          onBlur={(e) => {
            save({ privateNote: e.target.value });
          }}
        />
      </label>
      {error && <p role="alert">{error}</p>}
    </>
  );
};
