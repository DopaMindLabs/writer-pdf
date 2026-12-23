import { AddReview } from '@/shelf/AddReview';
import { useEffect, useState } from 'react';
import { removePaper, restorePaper } from '@dopamindlabs/writer-pdf/library';
import { AddPdf, ZoteroBrowser } from '@dopamindlabs/writer-pdf/zotero-ui';
import { LibrarySide } from '@/shelf/LibrarySide';
import { LibraryTools } from '@/shelf/LibraryTools';
import { PdfTile } from '@/shelf/PdfTile';
import { RemovedRow } from '@/shelf/RemovedRow';
import { PDF_MENU } from '@/shelf/pdfMenu';
import { MenuList } from '@/ui/MenuList';
import { Button } from '@/ui/Button';
import { shelfData, visibleBooks } from '@/shelf/filter';
import { addRemote, changePaper, editBook, marksFor, purge, type Book } from './library';
import { usePicker } from './LibraryPicker';
import type { LibraryState } from './useLibrary';
import { Undo } from './RemoveDialog';
import { BookDetails } from './BookDetails';
import { shortcut, type Preferences } from '@/settings/preferences';
interface Props {
  state: LibraryState;
  prefs: Preferences;
  settings: () => void;
}
const tile = (b: Book) => ({
  id: b.paper.id,
  title: b.paper.title,
  page: b.page,
  pages: b.scan?.frames.length ?? 0,
  highlights: marksFor(b).length,
  picture: b.scan?.cover ? (
    <img className="size-full object-cover object-top" src={b.scan.cover} alt="" />
  ) : (
    <span className="block h-full bg-desk p-4 font-serif">{b.paper.source.kind === 'zotero' ? 'Zotero' : 'PDF'}</span>
  ),
});
const removed = (b: Book, days: number) => {
  const left = days - (Date.now() - (b.paper.removedAt ?? 0)) / 86400000;
  return (
    <RemovedRow
      key={b.paper.id}
      pdf={{ ...tile(b), daysLeft: Math.max(0, Math.ceil(left)) }}
      onPutBack={() => {
        void changePaper(b.paper.id, restorePaper);
      }}
      onDelete={() => {
        const message =
          b.paper.source.kind === 'local'
            ? 'Permanently delete this local file and its notes?'
            : 'Keep the research in Highlights and remove the link from this shelf?';
        if (window.confirm(message)) void purge(b);
      }}
    />
  );
};
const Batch = ({ chosen, remove, end }: { chosen: Book[]; remove: (list: Book[]) => void; end: () => void }) => {
  const move = async () => {
    const collection = window.prompt('Collection name');
    if (collection === null) return;
    for (const b of chosen) await editBook(b.paper.id, (old) => ({ ...old, collection }));
    end();
  };
  return (
    <div className="flex items-center gap-2 py-4">
      {chosen.length} selected
      <Button
        onClick={() => {
          void move();
        }}
      >
        Move
      </Button>
      <Button
        disabled={!chosen.length}
        onClick={() => {
          remove(chosen);
          end();
        }}
      >
        Remove
      </Button>
      <Button onClick={end}>Done</Button>
    </div>
  );
};
interface GridProps extends Props {
  list: Book[];
  remove: (list: Book[]) => void;
  multiple: boolean;
  end: () => void;
  rows: boolean;
  highlights: boolean;
}
interface CellProps {
  b: Book;
  state: LibraryState;
  menu: string;
  toggle: (id: string) => void;
  multiple: boolean;
  selected: string[];
  select: (ids: string[]) => void;
  rows: boolean;
  highlights: boolean;
  open: (b: Book) => void;
  action: (b: Book, id: string) => void;
}
const Preview = ({
  book: b,
  simple,
  show,
  open,
}: {
  book: Book;
  simple: boolean;
  show: () => void;
  open: CellProps['open'];
}) =>
  simple ? (
    <div className="flex items-center justify-between border-b border-rule py-3">
      <button
        className="text-left font-serif"
        onClick={() => {
          open(b);
        }}
      >
        {b.paper.title}
      </button>
      <Button onClick={show}>More</Button>
    </div>
  ) : (
    <PdfTile
      pdf={tile(b)}
      onOpen={() => {
        open(b);
      }}
      onMenu={show}
    />
  );
const Cell = ({ b, state, menu, toggle, multiple, selected, select, rows, highlights, open, action }: CellProps) => {
  const id = b.paper.id;
  const show = () => {
    toggle(menu === id ? '' : id);
  };
  const tools =
    menu === id ? (
      <MenuList
        label="Paper actions"
        groups={PDF_MENU}
        onSelect={(key) => {
          action(b, key);
        }}
      />
    ) : null;
  return (
    <article key={id} className="relative min-w-0">
      {multiple && (
        <input
          type="checkbox"
          aria-label={'Select ' + b.paper.title}
          checked={selected.includes(id)}
          onChange={(e) => {
            select(e.target.checked ? [...selected, id] : selected.filter((s) => s !== id));
          }}
        />
      )}
      <Preview book={b} simple={rows || highlights} show={show} open={open} />
      {tools && <div className="absolute top-11 right-0 z-10">{tools}</div>}
      {b.paper.source.kind === 'zotero' && (
        <button
          className="text-xs underline"
          onClick={() => {
            state.inspect(id);
          }}
        >
          Zotero · {b.paper.state}
        </button>
      )}
      {highlights &&
        marksFor(b).map((m) => (
          <p className="my-2 border-l-2 pl-3" key={m.id}>
            p. {m.page} · {m.quote} {m.note}
          </p>
        ))}
    </article>
  );
};

const Grid = ({ state, list, remove, multiple, end, rows, highlights }: GridProps) => {
  const [menu, toggle] = useState('');
  const [selected, select] = useState<string[]>([]);
  const open = (b: Book) => {
    if (highlights) state.inspect(b.paper.id);
    else state.open(b);
  };
  const action = (b: Book, id: string) => {
    toggle('');
    if (id === 'open') open(b);
    else if (id === 'remove') remove([b]);
    else state.inspect(b.paper.id);
  };
  return (
    <>
      {multiple && <Batch chosen={list.filter((b) => selected.includes(b.paper.id))} remove={remove} end={end} />}
      <div className={rows || highlights ? '' : 'tiles'}>
        {list.map((b) => (
          <Cell
            key={b.paper.id}
            {...{ b, state, menu, toggle, multiple, selected, select, rows, highlights, open, action }}
          />
        ))}
      </div>
    </>
  );
};
const labels: Record<string, string> = {
  all: 'All PDFs',
  removed: 'Recently removed',
  reading: 'Reading',
  toRead: 'To read',
  finished: 'Finished',
  highlights: 'Highlights',
};
const useShelves = (props: Props) => {
  const { state, settings, prefs } = props;
  const picker = usePicker(state.add);
  const [extra, set] = useState<string[]>(() => localStorage.getItem('shelves')?.split('\n') ?? []);
  const [current, select] = useState('all');
  const [query, search] = useState('');
  const clear = (id: string) => {
    select(id);
    search('');
    state.inspect('');
  };
  const create = (prefix: string) => {
    const name = window.prompt('Name')?.trim();
    if (!name) return;
    const next = extra.concat(prefix + name);
    set(next);
    localStorage.setItem('shelves', next.join('\n'));
    clear(prefix + name);
  };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (shortcut(e, prefs) === 'Search every PDF') {
        e.preventDefault();
        document.querySelector<HTMLInputElement>('nav input')?.focus();
      }
    };
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('keydown', key);
    };
  }, [prefs]);
  const actions = {
    onSelect: clear,
    onSearch: search,
    onAdd: picker.choose,
    onNewCollection: () => {
      create('collection/');
    },
    onNewTag: () => {
      create('tag/');
    },
    onSettings: settings,
  };
  const side = <LibrarySide {...{ current, query, actions }} {...shelfData(state.books, extra)} />;
  return { picker, side, current, query, list: visibleBooks(state.books, current, query), clear };
};
const useShelfScreen = (props: Props) => {
  const { state } = props;
  const { books, client, choice, run } = state;
  const [zotero, browse] = useState(false);
  const [rows, layout] = useState(false);
  const [alpha, sort] = useState(false);
  const [multiple, batch] = useState(false);
  const [undo, setUndo] = useState<Book[]>([]);
  const { picker, side, current, list, clear } = useShelves(props);
  const details = books.find((b) => b.paper.id === state.details);
  if (alpha) list.sort((a, b) => a.paper.title.localeCompare(b.paper.title));
  const remove = (items: Book[]) => {
    run(async () => {
      for (const b of items) await changePaper(b.paper.id, removePaper);
      setUndo(items);
      state.inspect('');
    });
  };
  const link = async (b: Book['paper']) => {
    await addRemote(b);
    browse(false);
    clear('all');
  };
  return {
    books,
    client,
    choice,
    zotero,
    browse,
    rows,
    layout,
    alpha,
    sort,
    multiple,
    batch,
    undo,
    setUndo,
    picker,
    side,
    current,
    list,
    details,
    remove,
    link,
  };
};
const Header = ({
  current,
  client,
  browse,
  zotero,
  picker,
  sort,
  alpha,
  layout,
  rows,
  batch,
  multiple,
}: ReturnType<typeof useShelfScreen>) => (
  <div className="mb-6 flex flex-wrap items-center gap-2">
    <h1 className="mr-auto font-serif text-3xl">{labels[current] ?? current.split('/')[1]}</h1>
    {client && (
      <Button
        onClick={() => {
          browse(!zotero);
        }}
      >
        Zotero
      </Button>
    )}
    <Button onClick={picker.directory}>Add folder</Button>
    <LibraryTools
      onSort={() => {
        sort(!alpha);
      }}
      onShowList={() => {
        layout(!rows);
      }}
      onSelectSeveral={() => {
        batch(!multiple);
      }}
    />
  </div>
);
const SidePanels = ({
  screen,
  state,
  prefs,
}: Omit<Props, 'settings'> & { screen: ReturnType<typeof useShelfScreen> }) => {
  const { details, undo, setUndo } = screen;
  return (
    <>
      {details && (
        <BookDetails
          key={details.paper.id}
          book={details}
          prefs={prefs}
          close={() => {
            state.inspect('');
          }}
        />
      )}
      {!!undo.length && (
        <Undo
          key={undo[0].paper.id}
          books={undo}
          dismiss={() => {
            setUndo([]);
          }}
        />
      )}
    </>
  );
};
export const LibraryScreen = (props: Props) => {
  const { state, prefs } = props;
  const screen = useShelfScreen(props);
  const { books, client, choice, zotero, rows, multiple, batch, picker, side, current, list, remove, link } = screen;
  return (
    <div
      className="shell"
      onDragOver={(e) => {
        e.preventDefault();
      }}
      onDrop={(e) => {
        e.preventDefault();
        state.add(Array.from(e.dataTransfer.files));
      }}
    >
      {picker.inputs}
      {side}
      {state.drafts.length > 0 && <AddReview state={state} current={current} prefs={prefs} />}
      <main className="min-w-0 flex-1 overflow-y-auto p-6 md:p-10">
        <Header {...screen} />
        {state.error && <p role="alert">{state.error}</p>}
        {state.busy && <p role="status">Opening…</p>}
        {choice && <AddPdf key={choice.file.name + choice.client.account + String(choice.remaining)} {...choice} />}
        {client && zotero && (
          <ZoteroBrowser client={client} scope="personal" papers={books.map((b) => b.paper)} onLink={link} />
        )}
        <Shelf
          {...props}
          {...{ current, list, rows, multiple, remove }}
          end={() => {
            batch(false);
          }}
          empty={picker.empty}
          days={Number(prefs.library.keepRemoved)}
        />
      </main>
      <SidePanels screen={screen} prefs={prefs} state={state} />
    </div>
  );
};
const Shelf = (props: Omit<GridProps, 'highlights'> & { days: number; current: string; empty: React.ReactNode }) => {
  if (props.current === 'removed') return <ul>{props.list.map((b) => removed(b, props.days))}</ul>;
  if (!props.list.length) return props.state.books.length ? <p>No matching papers.</p> : props.empty;
  return <Grid {...props} highlights={props.current === 'highlights'} />;
};
