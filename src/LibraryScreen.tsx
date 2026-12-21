import { BookOpen, FileText, Trash2 } from 'lucide-react';
import { useLibrary } from './useLibrary';
import { LibraryPicker } from './LibraryPicker';
import { RemoveDialog } from './RemoveDialog';
import type { OpenBook } from './library';
export const LibraryScreen = ({ onOpen }: { onOpen: (item: OpenBook) => void }) => {
  const { add, open, remove, books, busy, error, pending, setPending, dialog } = useLibrary(onOpen);
  return (
    <div
      onDragOver={(e) => { e.preventDefault(); }}
      onDrop={(e) => {
        e.preventDefault();
        add(e.dataTransfer.files[0]);
      }}
    >
      <header>
        <BookOpen /> Writer PDF
      </header>
      <main className="library">
        <LibraryPicker busy={busy} add={add} />
        {error && <p role="alert">{error}</p>}
        {!books.length && !busy && (
          <section>
            <FileText size={42} />
            <h2>Drop a PDF here</h2>
            <p>Read and highlight documents saved on this device.</p>
          </section>
        )}
        {books.map((book) => (
          <article key={book.id}>
            <button disabled={busy} onClick={() => { open(book); }}>
              <FileText />
              {book.name}
            </button>
            <small>{book.pages} pp.</small>
            <button
              disabled={busy}
              aria-label={'Remove ' + book.name}
              onClick={() => {
                setPending(book);
                dialog.current?.showModal();
              }}
            >
              <Trash2 />
            </button>
          </article>
        ))}
        <RemoveDialog name={pending?.name} dialog={dialog} remove={remove} />
      </main>
    </div>
  );
};
