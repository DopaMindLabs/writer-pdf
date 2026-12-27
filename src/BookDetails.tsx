import { Button } from '@/ui/Button';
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
    <aside className="details text-field wrap-anywhere">
      <Button className="my-1 mr-1.5" onClick={close}>Close details</Button>
      <h2 className="title-window text-ink">{book.paper.title}</h2>
      {book.paper.state === 'archived' && (
        <Button
          className="my-1 mr-1.5"
          onClick={() => {
            run(() => changePaper(book.paper.id, restorePaper));
          }}
        >
          Put back
        </Button>
      )}
      {error && <p role="alert">{error}</p>}
      <ShelfEditor book={book} />
      {book.paper.source.kind === 'local' ? <LocalDetails book={book} /> : <LinkedDetails book={book} />}
      <Highlights book={book} />
      <Export book={book} style={prefs.citations.style} />
    </aside>
  );
};
