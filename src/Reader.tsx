import { useLayout, useMeasure } from '@/reading/useLayout';
import { useGestures } from '@/reading/useGestures';
import { useFocus } from '@/reading/useFocus';
import { hex } from '@/reading/colours';
import { useEffect, useState } from 'react';
import { PdfViewer } from '@dopamindlabs/writer-pdf';
import { search } from '@dopamindlabs/writer-pdf/search';
import { PaperDetails } from '@dopamindlabs/writer-pdf/zotero-ui';
import { MarkingTools } from '@/reading/MarkingTools';
import { PageControls } from '@/reading/PageControls';
import { ContentsList } from '@/reading/ContentsList';
import { FindResults } from '@/reading/FindResults';
import { ReadingLook } from '@/reading/ReadingLook';
import { SelectionTools } from '@/reading/SelectionTools';
import { Ink } from '@/reading/Ink';
import { useMarking, type Marking } from '@/reading/useMarking';
import { MARKING_TOOLS } from '@/reading/markingToolList';
import type { ReaderAction } from '@/reading/readerPanels';
import { shortcut, type Options } from '@/settings/preferences';
import { ReaderHeader } from './ReaderHeader';
import { Status } from './Status';
import { Highlights } from './Highlights';
import { Export } from './Export';
import { controller, editBook, marksFor, type Book, type OpenBook } from './library';

interface Props extends Options {
  active: boolean;
  beside: React.ReactNode;
  book: Book;
  opened: OpenBook;
  close: () => void;
}
const useView = ({ book, prefs, opened }: Props) => {
  const [page, set] = useState(prefs.reading.startAt === 'first' ? 1 : book.page || 1);
  const layout = useLayout(opened.scan.frames[page - 1] ?? opened.scan.frames[0], prefs.reading);
  const [fade, setFade] = useState(false);
  const [panel, show] = useState<ReaderAction | undefined>(
    prefs.reading.showContents ? 'contents' : window.innerWidth < 740 ? undefined : 'highlights',
  );
  const [text, toggle] = useState(false);
  const pages = opened.scan.frames.length;
  const go = (n: number) => {
    if (!Number.isInteger(n) || n < 1 || n > pages) return;
    set(n);
    void editBook(book.paper.id, (b) => ({
      ...b,
      page: n,
      last: Date.now(),
      shelf: b.shelf === 'toRead' ? 'reading' : b.shelf,
    }));
  };
  const jump = () => {
    const n = window.prompt('Go to page');
    if (n) go(Number(n));
  };
  const action = (id: ReaderAction) => {
    if (id === 'bookmark') {
      void editBook(book.paper.id, (b) => ({
        ...b,
        bookmarks: b.bookmarks.includes(page) ? b.bookmarks.filter((n) => n !== page) : b.bookmarks.concat(page),
      }));
    } else if (id === 'fullScreen') {
      if (document.fullscreenElement) void document.exitFullscreen();
      else void document.documentElement.requestFullscreen();
    } else show(id === panel ? undefined : id);
  };
  return { go, page, pages, ...layout, fade, setFade, panel, show, text, toggle, action, jump };
};
type View = ReturnType<typeof useView>;
interface Reading extends Props {
  view: View;
  tools: Marking;
  focus: ReturnType<typeof useFocus>;
}
const Find = ({ view, opened }: Reading) => {
  const [query, searchFor] = useState('');
  const [current, select] = useState(0);
  const results = search(opened.scan.index, query).map((r, i) => ({ text: r.excerpt, id: String(i), page: r.page }));
  return (
    <>
      <input
        type="search"
        aria-label="Find text"
        value={query}
        onChange={(e) => {
          searchFor(e.target.value);
          select(0);
        }}
      />
      <FindResults
        {...{ query, current, results }}
        onCurrentChange={(i) => {
          select(i);
          view.go(results[i].page);
        }}
      />
    </>
  );
};
const Contents = ({ opened, book, view: v }: Reading) => (
  <>
    <ContentsList entries={opened.scan.outline} page={v.page} onOpen={v.go} />
    <h3>Bookmarks</h3>
    {book.bookmarks.map((n) => (
      <button
        key={n}
        onClick={() => {
          v.go(n);
        }}
      >
        Page {n}
      </button>
    ))}
    <h3>Pages</h3>
    {opened.scan.frames.map((f, i) => (
      <button
        key={i}
        onClick={() => {
          v.go(i + 1);
        }}
      >
        {f.label ?? i + 1}
      </button>
    ))}
  </>
);
const More = (props: Reading) => {
  const { book, view: v, focus } = props;
  const hide = () => {
    v.show(undefined);
  };
  return (
    <>
      {props.beside}
      <button
        onClick={() => {
          v.toggle(!v.text);
          hide();
        }}
      >
        {v.text ? 'Show PDF' : 'Text only'}
      </button>
      <button
        onClick={() => {
          focus.set('start');
          hide();
        }}
      >
        Focus
      </button>
      <label>
        Private notes
        <textarea
          defaultValue={book.privateNote}
          onBlur={(e) => {
            const privateNote = e.target.value;
            void editBook(book.paper.id, (b) => ({ ...b, privateNote }));
          }}
        />
      </label>
      <PaperDetails paper={book.paper} controller={controller} />
    </>
  );
};
const Panel = (props: Reading) => {
  const { book, prefs, setPrefs, opened, view: v } = props;
  const hide = () => {
    v.show(undefined);
  };
  const panels = {
    contents: <Contents {...props} />,
    find: <Find {...props} />,
    highlights: <Highlights book={book} go={v.go} />,
    export: <Export book={book} style={prefs.citations.style} file={opened.file} />,
    look: (
      <ReadingLook
        value={prefs.reading}
        onChange={(reading) => {
          setPrefs({ ...prefs, reading });
        }}
        fade={v.fade}
        onFadeChange={v.setFade}
        onClose={hide}
      />
    ),
    more: <More {...props} />,
    bookmark: null,
    fullScreen: null,
  };
  return (
    <aside className="details controls">
      <button onClick={hide}>Close panel</button>
      {v.panel && panels[v.panel]}
    </aside>
  );
};
const Tools = ({ prefs, tools: t, focus }: Reading) => {
  const shown = MARKING_TOOLS.filter((a) => prefs.buttons.tools.some((b) => b.id === a.id && b.shown))
    .filter((a) => focus.phase !== 'active' || a.id === 'select' || prefs.focus.tools.some((id) => id === a.id))
    .map((a) => a.id);
  return t.selection ? (
    <SelectionTools
      colours={prefs.highlights.colours}
      onHighlight={(c) => {
        t.mark('highlight', hex[c]);
      }}
      onAction={t.perform}
    />
  ) : (
    <MarkingTools
      tool={t.tool}
      size={prefs.appearance.controlSize === 'large' ? 'touch' : 'compact'}
      direction={prefs.buttons.toolsGo === 'bottom' ? 'row' : 'column'}
      shown={shown}
      colour={t.colour}
      onToolChange={t.choose}
      onColour={t.cycle}
      onUndo={t.undo}
      onRedo={t.redo}
    />
  );
};
const Toolbar = (props: Reading) => {
  const { view: v, prefs } = props;
  return (
    <footer className="flex items-center justify-center gap-3 border-t border-rule bg-paper p-2">
      {prefs.buttons.toolsGo === 'bottom' && <Tools {...props} />}
      <PageControls
        page={v.page}
        pages={v.pages}
        zoom={v.zoom}
        onZoomChange={v.scale}
        onPageChange={v.go}
        onGoToPage={v.jump}
        onFitWidth={() => {
          v.scale('width');
        }}
      />
    </footer>
  );
};
const ReadingArea = ({ prefs, tools: t, book, view: v, opened, focus }: Reading) => {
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
const useShortcuts = ({ view: v, tools: t, prefs, focus, active }: Reading) => {
  useEffect(() => {
    if (!active) return;
    const actions: Partial<Record<string, () => void>> = {
      'Next page': () => {
        v.go(v.page + 1);
      },
      'Previous page': () => {
        v.go(v.page - 1);
      },
      'Go to page': v.jump,
      'Find in this PDF': () => {
        v.action('find');
      },
      Contents: () => {
        v.action('contents');
      },
      'Highlights and notes': () => {
        v.action('highlights');
      },
      Focus: () => {
        focus.set('start');
      },
      Underline: () => {
        t.mark('underline');
      },
      'Add note': () => {
        t.mark('note');
      },
      Undo: t.undo,
      Redo: t.redo,
    };
    const handler = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;
      if (e.key === 'Escape') {
        t.clear();
        v.show(undefined);
        return;
      }
      const name = shortcut(e, prefs);
      if (!name) return;
      const colour = prefs.highlights.colours.find((c) => c.name === name);
      if (colour) {
        t.mark('highlight', hex[colour.colour]);
        return;
      }
      const action = actions[name];
      if (action) {
        e.preventDefault();
        action();
      }
    };
    window.addEventListener('keydown', handler);
    return () => {
      window.removeEventListener('keydown', handler);
    };
  }, [prefs, v, t, focus, active]);
};
export const Reader = (props: Props) => {
  const view = useView(props);
  const tools = useMarking(props.book, props.prefs);
  const focus = useFocus();
  const reading = { ...props, view, tools, focus };
  useShortcuts(reading);
  return (
    <div className="reader flex h-dvh flex-col">
      <ReaderHeader
        {...props}
        id={props.book.paper.id}
        title={props.book.paper.title}
        focus={focus}
        onAction={view.action}
        open={view.panel}
        onBack={props.close}
        bookmarked={props.book.bookmarks.includes(view.page)}
      />
      {tools.error && <p role="alert">{tools.error}</p>}
      <div className="flex min-h-0 flex-1">
        {props.prefs.buttons.toolsGo === 'left' && <Tools {...reading} />}
        <ReadingArea {...reading} />
        {props.prefs.buttons.toolsGo === 'right' && <Tools {...reading} />}
        {view.panel && <Panel {...reading} />}
      </div>
      <Toolbar {...reading} />
    </div>
  );
};
