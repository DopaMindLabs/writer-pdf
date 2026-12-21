import { Highlighter, X } from 'lucide-react';
import type { SelectionCapture } from '@dopamindlabs/writer-pdf/annotations';
import type { Mark } from './library';
interface Props {
  marks: Mark[];
  selection?: SelectionCapture;
  go: (page: number) => void;
  select: (value: undefined) => void;
  save: (edit: (old: Mark[]) => Mark[]) => Promise<void>;
}
export const Highlights = ({ marks, selection, go, select, save }: Props) => (
  <footer>
    {selection ? (
      <>
        <button
          className="accent"
          onClick={() => void save((old) => [...old, { ...selection, id: crypto.randomUUID() }])}
        >
          <Highlighter />
          Highlight selection
        </button>
        <button aria-label="Cancel selection" onClick={() => { select(undefined); }}>
          <X />
        </button>
      </>
    ) : (
      <small>Select text to highlight</small>
    )}
    {marks.map((m) => (
      <div key={m.id}>
        <button onClick={() => { go(m.page); }} title={m.quote}>
          <span>
            {m.page} · {m.quote}
          </span>
        </button>
        <button
          aria-label={'Remove highlight: ' + m.quote}
          onClick={() => void save((old) => old.filter((item) => item.id !== m.id))}
        >
          <X />
        </button>
      </div>
    ))}
  </footer>
);
