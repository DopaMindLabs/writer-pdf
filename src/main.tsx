import { createRoot } from 'react-dom/client';
import { useEffect, useState, useRef } from 'react';
import { BookOpen, FileText, Plus, Trash2 } from 'lucide-react';
import {
  listBooks,
  importBook,
  openBook,
  removeBook,
  type Book,
  type OpenBook,
} from './library';
import { Reader } from './Reader';
import { configurePdfWorker } from '@dopamindlabs/writer-pdf/worker';
import worker from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?raw';
import './style.css';

configurePdfWorker(
  URL.createObjectURL(new Blob([worker], { type: 'text/javascript' })),
);
function Library({ onOpen }: { onOpen: (item: OpenBook) => void }) {
  const [books, setBooks] = useState<Book[]>([]);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(true);
  const [pending, setPending] = useState<Book>();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  async function run(action: () => Promise<void>) {
    setBusy(true);
    setError('');
    try {
      await action();
    } catch {
      setError(
        'Could not complete the action. Check local storage and use an unlocked PDF up to 100 MB.',
      );
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    void run(async () => setBooks(await listBooks()));
  }, []);
  function add(file?: File) {
    if (file && !busy) void run(async () => onOpen(await importBook(file)));
  }
  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        add(e.dataTransfer.files[0]);
      }}
    >
      <header>
        <BookOpen /> Writer PDF
      </header>
      <main className="library">
        <div className="title">
          <h1>Library</h1>
          <input
            hidden
            ref={input}
            type="file"
            accept=".pdf,application/pdf"
            aria-label="Choose PDF"
            onChange={(e) => {
              add(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
          <button
            className="accent"
            disabled={busy}
            onClick={() => input.current?.click()}
          >
            <Plus />
            Open PDF
          </button>
        </div>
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
            <button
              disabled={busy}
              onClick={() => run(async () => onOpen(await openBook(book)))}
            >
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
        <dialog ref={dialog} aria-labelledby="remove-title">
          <h2 id="remove-title">Remove {pending?.name}?</h2>
          <p>
            This deletes the local copy and its highlights. The original file
            stays on disk.
          </p>
          <form method="dialog">
            <button>Cancel</button>
            <button
              className="accent"
              onClick={() => {
                if (pending)
                  void run(async () => {
                    await removeBook(pending.id);
                    setBooks(books.filter((book) => book.id !== pending.id));
                  });
              }}
            >
              Remove PDF
            </button>
          </form>
        </dialog>
      </main>
    </div>
  );
}
function App() {
  const [current, setCurrent] = useState<OpenBook>();
  return current ? (
    <Reader {...current} close={() => setCurrent(undefined)} />
  ) : (
    <Library onOpen={setCurrent} />
  );
}
createRoot(document.getElementById('root')!).render(<App />);
