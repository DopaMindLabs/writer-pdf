import { type Book, changePaper, purge } from '@/library';
import { RemovedRow } from './RemovedRow';
import { bookTile } from './bookTile';
import { restorePaper } from '@dopamindlabs/writer-pdf/library';
import type { GridProps } from './screen.types';
import { LibraryGrid } from './LibraryGrid';

const removed = (b: Book, days: number, run: GridProps['state']['run']) => {
  const left = days - (Date.now() - (b.paper.removedAt ?? 0)) / 86400000;
  return (
    <RemovedRow
      key={b.paper.id}
      pdf={{ ...bookTile(b), daysLeft: Math.max(0, Math.ceil(left)) }}
      onPutBack={() => {
        run(() => changePaper(b.paper.id, restorePaper));
      }}
      onDelete={() => {
        const message =
          b.paper.source.kind === 'local'
            ? 'Permanently delete this local file and its notes?'
            : 'Keep the research in Highlights and remove the link from this shelf?';
        if (window.confirm(message)) run(() => purge(b));
      }}
    />
  );
};

export const LibraryShelf = (
  props: Omit<GridProps, 'highlights'> & {
    readonly days: number;
    readonly current: string;
    readonly empty: React.ReactNode;
  },
) => {
  if (props.current === 'removed') return <ul>{props.list.map((b) => removed(b, props.days, props.state.run))}</ul>;
  if (!props.list.length) return props.state.books.length ? <p>No matching papers.</p> : props.empty;
  return <LibraryGrid {...props} highlights={props.current === 'highlights'} />;
};
