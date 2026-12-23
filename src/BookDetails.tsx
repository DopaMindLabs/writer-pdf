import { restorePaper } from '@dopamindlabs/writer-pdf/library';
import { AttachmentActions, PaperDetails, ReferenceForm, useTask } from '@dopamindlabs/writer-pdf/zotero-ui';
import { SHELVES } from '@/shelf/shelves';
import { blobFor, changePaper, controller, editBook, type Book } from './library';
import { download } from './backup';
import { Highlights } from './Highlights';
import { Export } from './Export';
import type { Preferences } from '@/settings/preferences';

const LinkedDetails = ({ book: { paper } }: { book: Book }) => (
  <>
    <PaperDetails
      controller={controller}
      paper={paper}
      download={async () => {
        download(await blobFor(paper), paper.title + '.pdf');
      }}
    />
    <AttachmentActions controller={controller} paper={paper} />
  </>
);
const LocalDetails = ({ book }: { book: Book }) => {
  const { paper } = book;
  const { run, error } = useTask();
  const record = paper.records.at(0) ?? {
    key: 'LOCALREF',
    itemType: 'journalArticle',
    version: 0,
    title: paper.title,
    publicationTitle: '',
    volume: '',
    issue: '',
    pages: '',
    publisher: '',
    ISBN: '',
  };
  return (
    <details>
      <summary>Edit reference</summary>
      <ReferenceForm
        item={record}
        save={(patch) => {
          run(() =>
            changePaper(paper.id, (p) => ({
              ...p,
              title: patch.title ?? p.title,
              records: [{ ...record, ...patch }],
            })),
          );
        }}
      />
      {error && <p role="alert">{error}</p>}
    </details>
  );
};
const ShelfEditor = ({ book }: { book: Book }) => {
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
export const BookDetails = ({ book, prefs, close }: { book: Book; prefs: Preferences; close: () => void }) => (
  <aside className="controls details">
    <button onClick={close}>Close details</button>
    <h2 className="font-serif text-xl">{book.paper.title}</h2>
    {book.paper.state === 'archived' && (
      <button
        onClick={() => {
          void changePaper(book.paper.id, restorePaper);
        }}
      >
        Put back
      </button>
    )}
    <ShelfEditor book={book} />
    {book.paper.source.kind === 'local' ? <LocalDetails book={book} /> : <LinkedDetails book={book} />}
    <Highlights book={book} />
    <Export book={book} style={prefs.citations.style} />
  </aside>
);
