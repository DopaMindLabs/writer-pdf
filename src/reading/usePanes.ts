import type { Props } from './compare.types';
import { useState } from 'react';
import { useTask } from '@dopamindlabs/writer-pdf/zotero-ui';
import { type Book, openBook } from '@/library';

export const usePanes = ({ first, close }: Props) => {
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
