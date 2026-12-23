import { useState } from 'react';
import { useTask } from '@dopamindlabs/writer-pdf/zotero-ui';
import { openBook, type Book, type OpenBook } from './library';
import type { Options } from './settings/preferences';
import { Reader } from './Reader';

interface Props extends Options {
  books: Book[];
  first: OpenBook;
  close: () => void;
}
const clamp = (percent: number) => Math.min(75, Math.max(25, Math.round(percent)));
const Divider = ({ width, resize }: { width: number; resize: (n: number) => void }) => (
  <div
    role="separator"
    aria-label="Resize readers"
    aria-orientation="vertical"
    aria-valuenow={width}
    aria-valuemin={25}
    aria-valuemax={75}
    tabIndex={0}
    className="w-2 cursor-col-resize touch-none bg-rule"
    onPointerDown={(e) => {
      e.currentTarget.setPointerCapture(e.pointerId);
    }}
    onPointerMove={(e) => {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) resize(clamp((100 * e.clientX) / window.innerWidth));
    }}
    onKeyDown={(e) => {
      if (e.key === 'ArrowRight') resize(clamp(width + 5));
      if (e.key === 'ArrowLeft') resize(clamp(width - 5));
    }}
  />
);
const usePanes = ({ first, close }: Props) => {
  const [panes, set] = useState([first]);
  const [active, focus] = useState(first.id);
  const [width, resize] = useState(50);
  const { error, run } = useTask();
  const compare = (b: Book) => {
    run(async () => {
      const second = await openBook(b);
      set([panes[0], second]);
      focus(second.id);
    });
  };
  const split = panes.length > 1;
  const dismiss = (id: string) => {
    const other = panes.find((p) => p.id !== id);
    if (!other) {
      close();
      return;
    }
    set([other]);
    focus(other.id);
  };
  return { panes, set, active, focus, width, resize, error, compare, split, dismiss };
};
const Choices = ({ books, opened, compare }: { books: Book[]; opened: OpenBook; compare: (book: Book) => void }) => (
  <>
    {books
      .filter((b) => b.paper.state === 'active' && b.paper.id !== opened.id)
      .map((b) => (
        <button
          key={b.paper.id}
          onClick={() => {
            compare(b);
          }}
        >
          Open beside {b.paper.title}
        </button>
      ))}
  </>
);
const SwitchPanes = ({ set, panes, active, focus }: ReturnType<typeof usePanes>) => (
  <div className="controls flex justify-center">
    <button
      onClick={() => {
        set([...panes].reverse());
      }}
    >
      Swap sides
    </button>
    <button
      onClick={() => {
        const other = panes.find((p) => p.id !== active);
        if (other) focus(other.id);
      }}
    >
      Switch active PDF
    </button>
  </div>
);
export const Compare = (props: Props) => {
  const { books, prefs, setPrefs } = props;
  const state = usePanes(props);
  const { panes, active, focus, width, resize, error, compare, split, dismiss } = state;
  return (
    <div className={split ? 'comparing' : ''}>
      {error && <p role="alert">{error}</p>}
      {split && <SwitchPanes {...state} />}
      <div className="flex">
        {panes.map((opened, i) => {
          const book = books.find((b) => b.paper.id === opened.id);
          if (!book) return null;
          const beside = split ? null : <Choices books={books} opened={opened} compare={compare} />;
          return (
            <div
              key={opened.id}
              className="flex min-w-0"
              style={{ width: split ? String(i === 0 ? width : 100 - width) + '%' : '100%' }}
              data-active={opened.id === active}
              onPointerDown={() => {
                focus(opened.id);
              }}
              onFocus={() => {
                focus(opened.id);
              }}
            >
              {i === 1 && <Divider width={width} resize={resize} />}
              <Reader
                {...{ prefs, setPrefs }}
                book={{ ...book, scan: opened.scan }}
                opened={opened}
                close={() => {
                  dismiss(opened.id);
                }}
                active={opened.id === active}
                beside={beside}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
