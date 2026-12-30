import { type Book, marksFor } from '@/library';

export const bookTile = (b: Book) => ({
  id: b.paper.id,
  title: b.paper.title,
  page: b.page,
  pages: b.scan?.frames.length ?? 0,
  highlights: marksFor(b).length,
  picture: b.scan?.cover ? (
    <img className="size-full object-cover object-top" src={b.scan.cover} alt="" />
  ) : (
    <span className="block h-full bg-desk title-pdf p-4">
      {b.paper.source.kind === 'zotero' ? 'Zotero' : 'PDF'}
    </span>
  ),
});
