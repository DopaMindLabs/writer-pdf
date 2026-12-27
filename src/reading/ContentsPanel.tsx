import { Button } from '@/ui/Button';
import type { Reading } from './reader.types';
import { ContentsList } from '@/reading/ContentsList';

export const ContentsPanel = ({ opened, book, view: v }: Reading) => (
  <>
    <ContentsList entries={opened.scan.outline} page={v.page} onOpen={v.go} />
    <h3 className="pt-4 pb-1.5 text-caption text-ink-3">Bookmarks</h3>
    {book.bookmarks.map((n) => (
      <Button
        className="my-1 mr-1.5"
        key={n}
        onClick={() => {
          v.go(n);
        }}
      >
        Page {n}
      </Button>
    ))}
    <h3 className="pt-4 pb-1.5 text-caption text-ink-3">Pages</h3>
    {opened.scan.frames.map((f, i) => (
      <Button
        className="my-1 mr-1.5"
        key={i}
        onClick={() => {
          v.go(i + 1);
        }}
      >
        {f.label ?? i + 1}
      </Button>
    ))}
  </>
);
