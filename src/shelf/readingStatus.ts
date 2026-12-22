import type { ShelfPdf } from './shelf.types';

type Progress = Pick<ShelfPdf, 'page' | 'pages'>;

const count = (amount: number, one: string): string =>
  `${String(amount)} ${amount === 1 ? one : `${one}s`}`;

export const pageCount = (pages: number): string => count(pages, 'page');

export const readingStatus = ({ page, pages }: Progress): string => {
  if (page === 0) return pageCount(pages);
  return page >= pages ? 'Finished' : `Page ${String(page)} of ${String(pages)}`;
};

/** Share read, from 0 to 100. */
export const readingPercent = ({ page, pages }: Progress): number =>
  pages > 0 ? Math.min(100, Math.floor((page * 100) / pages)) : 0;

export const pagesAndHighlights = ({
  pages,
  highlights,
}: Pick<ShelfPdf, 'pages' | 'highlights'>): string =>
  highlights > 0 ? `${pageCount(pages)}, ${count(highlights, 'highlight')}` : pageCount(pages);
