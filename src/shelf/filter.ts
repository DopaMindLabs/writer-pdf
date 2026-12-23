import { search } from '@dopamindlabs/writer-pdf/search';
import { marksFor, type Book } from '@/library';

const textFor = (book: Book) =>
  [
    book.paper.title,
    ...book.tags,
    book.collection,
    book.privateNote,
    ...marksFor(book).flatMap((m) => [m.quote, m.note]),
    ...book.paper.records.flatMap((i) => [
      i.note,
      i.DOI,
      i.date,
      ...(i.creators?.map((c) => c.name ?? c.lastName) ?? []),
      ...(i.tags?.map((t) => t.tag) ?? []),
    ]),
  ].join(' ');
const matches = (book: Book, q: string) =>
  !q || textFor(book).toLowerCase().includes(q.toLowerCase()) || search(book.scan?.index ?? [], q, 1).length > 0;
const inView = (b: Book, view: string) => {
  if (b.paper.state === 'removed' || view === 'removed') return b.paper.state === view;
  if (view === 'highlights')
    return (
      !!marksFor(b).length ||
      b.paper.state === 'archived' ||
      !!b.privateNote ||
      b.paper.records.some((i) => i.itemType === 'note')
    );
  if (b.paper.state === 'archived') return false;
  return (
    view === 'all' ||
    view === b.shelf ||
    view === 'collection/' + b.collection ||
    b.tags.some((tag) => view === 'tag/' + tag)
  );
};
export const visibleBooks = (books: Book[], view: string, query: string) =>
  books.filter((b) => inView(b, view) && matches(b, query));
export const shelfData = (books: Book[], extra: string[]) => {
  const active = visibleBooks(books, 'all', '');
  const count = (view: string) => visibleBooks(books, view, '').length;
  const names = (label: string, values: string[]) =>
    [
      ...new Set([
        ...values.filter(Boolean),
        ...extra.filter((s) => s.startsWith(label)).map((s) => s.slice(label.length)),
      ]),
    ].map((name) => ({ id: label + name, name, count: count(label + name) }));
  return {
    collections: names(
      'collection/',
      active.map((b) => b.collection),
    ),
    tags: names(
      'tag/',
      active.flatMap((b) => b.tags),
    ),
    counts: {
      all: active.length,
      reading: count('reading'),
      finished: count('finished'),
      toRead: count('toRead'),
      removed: count('removed'),
      highlights: books.filter((b) => b.paper.state !== 'removed').flatMap(marksFor).length,
    },
  };
};
