import { ArrowLeft, ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-react';
import type { Book } from './library';
interface HeaderProps {
  book: Book;
  page: number;
  zoom: number;
  go: (page: number) => void;
  setZoom: (zoom: number) => void;
  close: () => void;
}
export const ReaderHeader = ({ book, page, zoom, go, setZoom, close }: HeaderProps) => (
  <header>
    <button aria-label="Back to library" onClick={close}>
      <ArrowLeft />
    </button>
    <strong>{book.name}</strong>
    <button aria-label="Previous page" disabled={page === 1} onClick={() => { go(page - 1); }}>
      <ChevronLeft />
    </button>
    <span>
      {page} / {book.pages}
    </span>
    <button aria-label="Next page" disabled={page === book.pages} onClick={() => { go(page + 1); }}>
      <ChevronRight />
    </button>
    <button aria-label="Zoom out" disabled={zoom <= 50} onClick={() => { setZoom(zoom - 10); }}>
      <Minus />
    </button>
    <span>{zoom}%</span>
    <button aria-label="Zoom in" disabled={zoom >= 250} onClick={() => { setZoom(zoom + 10); }}>
      <Plus />
    </button>
  </header>
);
