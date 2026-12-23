import type { Props } from './screen.types';
import { useState } from 'react';
import { type Book, changePaper, addRemote } from '@/library';
import { useShelves } from './useShelves';
import { removePaper } from '@dopamindlabs/writer-pdf/library';

export const useShelfScreen = (props: Props) => {
  const { state } = props;
  const { books, client, choice, run } = state;
  const [zotero, browse] = useState(false);
  const [rows, layout] = useState(false);
  const [alpha, sort] = useState(false);
  const [multiple, batch] = useState(false);
  const [undo, setUndo] = useState<Book[]>([]);
  const { picker, side, current, list: visible, clear } = useShelves(props);
  const details = books.find((b) => b.paper.id === state.details);
  const list = alpha ? [...visible].sort((a, b) => a.paper.title.localeCompare(b.paper.title)) : visible;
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
