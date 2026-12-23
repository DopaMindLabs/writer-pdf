import type { Prepared } from '@/library';
import type { Review } from './review.types';
import { useState } from 'react';

export const useDraft = (draft: Prepared, r: Review) => {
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
