import { useEffect, useState, useRef } from 'react';
import { listBooks, importBook, openBook, removeBook, type Book, type OpenBook } from './library';
export const useLibrary = (onOpen: (item: OpenBook) => void) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(true);
  const [pending, setPending] = useState<Book>();
  const dialog = useRef<HTMLDialogElement>(null);

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    setError('');
    try {
      await action();
    } catch {
      setError(
        'Could not complete the action. Check local storage and use an unlocked PDF up to 100 MB.',
      );
    } finally {
      setBusy(false);
    }
  };
  useEffect(() => {
    void run(async () => { setBooks(await listBooks()); });
  }, []);
  const add = (file?: File) => {
    if (file && !busy) void run(async () => { onOpen(await importBook(file)); });
  };
  const open = (book: Book) => {
    void run(async () => {
      onOpen(await openBook(book));
    });
  };
  const remove = () => {
    if (pending)
      void run(async () => {
        await removeBook(pending.id);
        setBooks(books.filter((book) => book.id !== pending.id));
      });
  };
  return { add, open, remove, books, busy, error, pending, setPending, dialog };
};
