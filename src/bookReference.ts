import { referenceOf } from '@dopamindlabs/writer-pdf/citations';
import type { Book } from './library';
export const bookReference = (book: Book) => {
  const item = book.paper.records.find((i) => !['attachment', 'annotation', 'note'].includes(i.itemType));
  return item ? referenceOf(item) : { title: book.paper.title, authors: [], year: '' };
};
