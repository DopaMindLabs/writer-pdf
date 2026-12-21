import { useState, useRef } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Highlighter,
  X,
} from 'lucide-react';
import { PdfViewer } from '@dopamindlabs/writer-pdf';
import {
  AnnotationLayer,
  useTextSelection,
  type SelectionCapture,
} from '@dopamindlabs/writer-pdf/annotations';
import { editMarks, type OpenBook, type Mark } from './library';

function Status({
  status,
  onRetry,
}: {
  status: 'error' | 'loading';
  onRetry?: () => void;
}) {
  return status === 'error' ? (
    <p role="alert">
      Unable to read PDF.<button onClick={onRetry}>Retry</button>
    </p>
  ) : (
    <p role="status">Loading PDF…</p>
  );
}

export function Reader({
  book,
  file,
  close,
}: OpenBook & { close: () => void }) {
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [marks, setMarks] = useState(book.marks);
  const [selection, select] = useState<SelectionCapture>();
  const [error, setError] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  useTextSelection({ containerRef, onCapture: select });
  function go(next: number) {
    select(undefined);
    setPage(Math.max(1, Math.min(next, book.pages)));
    containerRef.current?.scrollTo(0, 0);
  }
  async function save(change: (previous: Mark[]) => Mark[]) {
    try {
      setMarks(await editMarks(book.id, change));
      setError(false);
      select(undefined);
      window.getSelection()?.removeAllRanges();
    } catch {
      setError(true);
    }
  }
  return (
    <div className="reader">
      <header>
        <button aria-label="Back to library" onClick={close}>
          <ArrowLeft />
        </button>
        <strong>{book.name}</strong>
        <button
          aria-label="Previous page"
          disabled={page === 1}
          onClick={() => go(page - 1)}
        >
          <ChevronLeft />
        </button>
        <span>
          {page} / {book.pages}
        </span>
        <button
          aria-label="Next page"
          disabled={page === book.pages}
          onClick={() => go(page + 1)}
        >
          <ChevronRight />
        </button>
        <button
          aria-label="Zoom out"
          disabled={zoom <= 50}
          onClick={() => setZoom(zoom - 10)}
        >
          <Minus />
        </button>
        <span>{zoom}%</span>
        <button
          aria-label="Zoom in"
          disabled={zoom >= 250}
          onClick={() => setZoom(zoom + 10)}
        >
          <Plus />
        </button>
      </header>
      {error && (
        <p role="alert">Could not save your highlights on this device.</p>
      )}
      <main ref={containerRef}>
        <PdfViewer
          blob={file}
          title={book.name}
          page={page}
          onPageChange={go}
          scale={zoom / 100}
          singlePage
          Status={Status}
          pageOverlay={(number) => (
            <AnnotationLayer
              page={number}
              getMarkLabel={(m) => m.quote}
              annotations={marks.map((m) => ({
                ...m,
                kind: 'highlight',
                color: 'yellow',
                createdAt: 0,
              }))}
            />
          )}
        />
      </main>
      <footer>
        {selection ? (
          <>
            <button
              className="accent"
              onClick={() =>
                save((old) => [
                  ...old,
                  { ...selection, id: crypto.randomUUID() },
                ])
              }
            >
              <Highlighter />
              Highlight selection
            </button>
            <button
              aria-label="Cancel selection"
              onClick={() => select(undefined)}
            >
              <X />
            </button>
          </>
        ) : (
          <small>Select text to highlight</small>
        )}
        {marks.map((m) => (
          <div key={m.id}>
            <button onClick={() => go(m.page)} title={m.quote}>
              <span>
                {m.page} · {m.quote}
              </span>
            </button>
            <button
              aria-label={'Remove highlight: ' + m.quote}
              onClick={() =>
                save((old) => old.filter((item) => item.id !== m.id))
              }
            >
              <X />
            </button>
          </div>
        ))}
      </footer>
    </div>
  );
}
