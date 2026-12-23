import type { Props } from './review.types';
import { useState } from 'react';
import { useTask } from '@dopamindlabs/writer-pdf/zotero-ui';
import { type Prepared, storeLocal } from '@/library';

export const useReview = ({ state, current, prefs }: Props) => {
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
