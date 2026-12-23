import { useTask } from '@dopamindlabs/writer-pdf/zotero-ui';
import type { Props } from './reader.types';
import { useState } from 'react';
import { useLayout } from '@/reading/useLayout';
import type { ReaderAction, ReaderPanel } from '@/reading/readerPanels';
import { editBook } from '@/library';

export const useView = ({ book, prefs, opened }: Props) => {
  const { run, error } = useTask();
  const [page, set] = useState(prefs.reading.startAt === 'first' ? 1 : book.page || 1);
  const layout = useLayout(opened.scan.frames[page - 1] ?? opened.scan.frames[0], prefs.reading);
  const [fade, setFade] = useState(false);
  const [panel, show] = useState<ReaderPanel | undefined>(
    prefs.reading.showContents ? 'contents' : window.innerWidth < 740 ? undefined : 'highlights',
  );
  const [text, toggle] = useState(false);
  const pages = opened.scan.frames.length;
  const go = (n: number) => {
    if (!Number.isInteger(n) || n < 1 || n > pages) return;
    set(n);
    run(() =>
      editBook(book.paper.id, (b) => ({
        ...b,
        page: n,
        last: Date.now(),
        shelf: b.shelf === 'toRead' ? 'reading' : b.shelf,
      })),
    );
  };
  const jump = () => {
    const n = window.prompt('Go to page');
    if (n) go(Number(n));
  };
  const action = (id: ReaderAction) => {
    if (id === 'bookmark') {
      run(() =>
        editBook(book.paper.id, (b) => ({
          ...b,
          bookmarks: b.bookmarks.includes(page) ? b.bookmarks.filter((n) => n !== page) : b.bookmarks.concat(page),
        })),
      );
    } else if (id === 'fullScreen') {
      run(async () => {
        if (!document.fullscreenEnabled) throw new Error('Full screen is unavailable.');
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      });
    } else show(id === panel ? undefined : id);
  };
  return { error, go, page, pages, ...layout, fade, setFade, panel, show, text, toggle, action, jump };
};
