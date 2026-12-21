import { useState, useRef } from 'react';
import { Highlights } from './Highlights';
import { ReaderHeader } from './ReaderHeader';
import { Status } from './Status';
import { PdfViewer } from '@dopamindlabs/writer-pdf';
import {
  AnnotationLayer,
  useTextSelection,
  type SelectionCapture,
} from '@dopamindlabs/writer-pdf/annotations';
import { editMarks, type OpenBook, type Mark } from './library';

export const Reader = ({ book, file, close }: OpenBook & { close: () => void }) => {
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [marks, setMarks] = useState(book.marks);
  const [selection, select] = useState<SelectionCapture>();
  const [error, setError] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  useTextSelection({ containerRef, onCapture: select });
  const go = (next: number) => {
    select(undefined);
    setPage(Math.max(1, Math.min(next, book.pages)));
    containerRef.current?.scrollTo(0, 0);
  };
  const save = async (change: (previous: Mark[]) => Mark[]) => {
    try {
      setMarks(await editMarks(book.id, change));
      setError(false);
      select(undefined);
      window.getSelection()?.removeAllRanges();
    } catch {
      setError(true);
    }
  };
  return (
    <div className="reader">
      <ReaderHeader {...{ book, page, zoom, go, setZoom, close }} />
      {error && <p role="alert">Could not save your highlights on this device.</p>}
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
      <Highlights {...{ marks, selection, go, select, save }} />
    </div>
  );
};
