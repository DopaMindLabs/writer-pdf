import { useTask } from '@dopamindlabs/writer-pdf/zotero-ui';
import { type Book, changePaper } from './library';
import type { Preferences } from '@/settings/preferences';
import { restorePaper } from '@dopamindlabs/writer-pdf/library';
import { ShelfEditor } from './shelf/ShelfEditor';
import { LocalDetails } from './shelf/LocalDetails';
import { LinkedDetails } from './shelf/LinkedDetails';
import { Highlights } from './Highlights';
import { Export } from './Export';

export const BookDetails = ({
  book,
  prefs,
  close,
}: {
  readonly book: Book;
  readonly prefs: Preferences;
  readonly close: () => void;
}) => {
  const { run, error } = useTask();
  return (
    <aside className="controls details">
      <button onClick={close}>Close details</button>
      <h2 className="font-serif text-xl">{book.paper.title}</h2>
      {book.paper.state === 'archived' && (
        <button
          onClick={() => {
            run(() => changePaper(book.paper.id, restorePaper));
          }}
        >
          Put back
        </button>
      )}
      {error && <p role="alert">{error}</p>}
      <ShelfEditor book={book} />
      {book.paper.source.kind === 'local' ? <LocalDetails book={book} /> : <LinkedDetails book={book} />}
      <Highlights book={book} />
      <Export book={book} style={prefs.citations.style} />
    </aside>
  );
};
