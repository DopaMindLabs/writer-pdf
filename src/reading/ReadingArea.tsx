import type { Reading } from './reader.types';
import { useMeasure } from '@/reading/useLayout';
import { useGestures } from '@/reading/useGestures';
import { marksFor } from '@/library';
import { PdfViewer } from '@dopamindlabs/writer-pdf';
import { Status } from '@/Status';
import { Ink } from '@/reading/Ink';

export const ReadingArea = ({ prefs, tools: t, book, view: v, opened, focus }: Reading) => {
  useMeasure(t.containerRef, v.measure);
  useGestures(prefs.pen, t, (direction) => {
    v.go(v.page + direction);
  });
  const look = prefs.reading;
  const marks = look.showHighlights
    ? marksFor(book).filter((m) => m.kind !== 'ink' || prefs.highlights.penMarks === 'show')
    : [];
  return (
    <main
      className="min-w-0 flex-1 overflow-auto"
      ref={t.containerRef}
      data-page-colour={look.pageColour}
      data-trim={look.trimMargins}
      data-fade={v.fade || (focus.phase === 'active' && prefs.focus.fade)}
      onPointerMove={(e) => {
        const el = e.currentTarget;
        el.style.setProperty('--reading-line', String(e.clientY - el.getBoundingClientRect().top) + 'px');
      }}
    >
      {v.text ? (
        <article
          className="mx-auto max-w-prose p-10"
          style={{
            fontSize: look.textSize,
            fontFamily: 'var(--font-' + look.font + ')',
            lineHeight: { normal: 1.5, wide: 1.8, wider: 2.1 }[look.lineSpacing],
          }}
        >
          {opened.scan.index[v.page - 1].text || 'This page has no selectable text.'}
        </article>
      ) : (
        <PdfViewer
          blob={opened.file}
          password={opened.password}
          title={book.paper.title}
          Status={Status}
          singlePage={look.movement === 'one'}
          spread={look.movement === 'two'}
          page={v.page}
          onPageChange={v.go}
          scale={v.zoom / 100}
          pageOverlay={(page) => (
            <Ink
              page={page}
              marks={marks}
              color={t.color}
              tool={t.tool}
              save={t.save}
              remove={t.remove}
              penOnly={prefs.pen.penOnly}
            />
          )}
        />
      )}
    </main>
  );
};
