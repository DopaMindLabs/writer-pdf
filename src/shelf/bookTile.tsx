import { type Book, marksFor } from '@/library';

export const tile = (b: Book) => ({
  id: b.paper.id,
  title: b.paper.title,
  page: b.page,
  pages: b.scan?.frames.length ?? 0,
  highlights: marksFor(b).length,
  picture: b.scan?.cover ? (
    <img className="size-full object-cover object-top" src={b.scan.cover} alt="" />
  ) : (
    <span className="block h-full bg-desk p-4 font-serif">{b.paper.source.kind === 'zotero' ? 'Zotero' : 'PDF'}</span>
  ),
});
