import type { Reading } from './reader.types';
import { ContentsList } from '@/reading/ContentsList';

export const ContentsPanel = ({ opened, book, view: v }: Reading) => (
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
