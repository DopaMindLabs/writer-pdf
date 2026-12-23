import { useState } from 'react';
import { useTask } from '@dopamindlabs/writer-pdf/zotero-ui';
import { Button } from '@/ui/Button';
import { storeLocal, type Prepared } from '@/library';
import type { LibraryState } from '@/useLibrary';
import type { Preferences } from '@/settings/preferences';
import { AddSeveral } from './AddSeveral';
import { SHELVES } from './shelves';
import { shelfData } from './filter';

interface Props {
  state: LibraryState;
  current: string;
  prefs: Preferences;
}
const picture = (d: Prepared) => <img src={d.opened.scan.cover} className="w-full" alt="" />;
const useReview = ({ state, current, prefs }: Props) => {
  const [shelf, place] = useState(prefs.library.shelf);
  const [collection, move] = useState(current.startsWith('collection/') ? current.slice(11) : '');
  const [remaining, select] = useState(state.drafts);
  const { busy, run, error } = useTask();
  const duplicate = (draft: Prepared) => state.books.some((b) => b.hash === draft.book.hash);
  const close = () => {
    state.review([]);
  };
  const add = async (draft: Prepared, open: boolean) => {
    const book = { ...draft.book, shelf, collection };
    const result = await storeLocal({ ...draft, book });
    if (open) state.show(result);
  };
  const submit = (draft: Prepared, open: boolean) => {
    run(async () => {
      await add(draft, open);
      close();
    });
  };
  const all = () => {
    run(async () => {
      for (const d of remaining) if (!duplicate(d)) await add(d, false);
      close();
    });
  };
  return { shelf, place, collection, move, remaining, select, busy, error, duplicate, close, submit, all };
};
type Review = ReturnType<typeof useReview>;
const Batch = ({ state, review: r }: { state: LibraryState; review: Review }) => {
  const list = shelfData(state.books, localStorage.getItem('shelves')?.split('\n') ?? []).collections;
  const files = r.remaining.map((d) => ({
    id: d.opened.id,
    title: d.book.paper.title,
    picture: picture(d),
    pages: d.opened.scan.frames.length,
    state: r.duplicate(d) ? ('duplicate' as const) : ('ready' as const),
  }));
  return (
    <AddSeveral
      files={files}
      collections={[{ value: '', label: 'No collection' }, ...list.map((c) => ({ value: c.name, label: c.name }))]}
      collection={r.collection}
      shelf={r.shelf}
      onCollectionChange={r.move}
      onShelfChange={r.place}
      onFix={(id) => {
        const draft = r.remaining.find((d) => d.opened.id === id);
        if (draft) r.submit(draft, true);
      }}
      onLeaveOut={(id) => {
        r.select(r.remaining.filter((d) => d.opened.id !== id));
      }}
      onCancel={r.close}
      onAdd={r.all}
    />
  );
};
const useDraft = (draft: Prepared, r: Review) => {
  const [title, name] = useState(draft.book.paper.title);
  const [authors, by] = useState('');
  const [date, year] = useState('');
  const [tags, tag] = useState('');
  const save = (open: boolean) => {
    const creators = authors
      .split(';')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => ({ creatorType: 'author', name: s }));
    const reference = {
      itemType: 'journalArticle',
      key: 'LOCALREF',
      title,
      date,
      creators,
      version: 0,
      volume: '',
      publicationTitle: '',
      pages: '',
      issue: '',
      publisher: '',
      ISBN: '',
    };
    const paper = { ...draft.book.paper, title, records: [reference] };
    const book = {
      ...draft.book,
      paper,
      tags: tags
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    r.submit({ ...draft, book }, open);
  };
  return { title, name, authors, by, date, year, tags, tag, save };
};
const Status = ({ review: r }: { review: Review }) => (
  <label>
    Status
    <select
      value={r.shelf}
      onChange={(e) => {
        const s = SHELVES.find((s) => s.value === e.target.value);
        if (s) r.place(s.value);
      }}
    >
      {SHELVES.map((s) => (
        <option key={s.value} value={s.value}>
          {s.label}
        </option>
      ))}
    </select>
  </label>
);
const Field = ({ label, value, change }: { label: string; value: string; change: (s: string) => void }) => (
  <label>
    {label}
    <input
      value={value}
      onChange={(e) => {
        change(e.target.value);
      }}
    />
  </label>
);
const Single = ({ draft, review: r }: { draft: Prepared; review: Review }) => {
  const { title, name, authors, by, date, year, tags, tag, save } = useDraft(draft, r);
  return (
    <section className="controls w-120 max-w-full border border-rule bg-paper p-6 shadow-popover">
      <h2>Add a PDF</h2>
      <div className="float-right ml-4 w-24">{picture(draft)}</div>
      {r.duplicate(draft) ? (
        <>
          <p>Already in your library. Keep the existing highlights and notes.</p>
          <Button
            onClick={() => {
              r.submit(draft, true);
            }}
          >
            Open existing
          </Button>
        </>
      ) : (
        <>
          <Field label="Title" value={title} change={name} />
          <Field label="Authors (separate with semicolons)" value={authors} change={by} />
          <Field label="Year" value={date} change={year} />
          <Field label="Tags" value={tags} change={tag} />
          <Field label="Collection" value={r.collection} change={r.move} />
          <Status review={r} />
          <div className="my-4 flex flex-wrap gap-2">
            <Button
              disabled={!title}
              onClick={() => {
                save(false);
              }}
            >
              Add and close
            </Button>
            <Button
              kind="primary"
              disabled={!title}
              onClick={() => {
                save(true);
              }}
            >
              Add and read
            </Button>
          </div>
        </>
      )}
      <Button onClick={r.close}>Cancel</Button>
    </section>
  );
};
export const AddReview = (props: Props) => {
  const review = useReview(props);
  const { drafts } = props.state;
  return (
    <dialog
      aria-label="Review selected PDFs"
      ref={(el) => {
        el?.showModal();
      }}
      onCancel={review.close}
      className="m-auto max-h-[90dvh] bg-paper text-ink backdrop:bg-black/25"
    >
      <fieldset disabled={review.busy}>
        {drafts.length > 1 ? <Batch review={review} state={props.state} /> : <Single draft={drafts[0]} review={review} />}
        {review.error && <p role="alert">{review.error}</p>}
      </fieldset>
    </dialog>
  );
};
