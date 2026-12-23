import { useTask } from '@dopamindlabs/writer-pdf/zotero-ui';
import { useEffect, useRef, useState } from 'react';
import { restorePaper } from '@dopamindlabs/writer-pdf/library';
import { changePaper, type Book } from '@/library';
import { UndoNotice } from '@/ui/UndoNotice';
export const Undo = ({ books, dismiss }: { books: Book[]; dismiss: () => void }) => {
  const { run, error } = useTask();
  const [hover, pause] = useState(false);
  const [focus, hold] = useState(false);
  const remaining = useRef(10000);
  useEffect(() => {
    if (hover || focus) return;
    const start = Date.now();
    const timer = setTimeout(dismiss, remaining.current);
    return () => {
      clearTimeout(timer);
      remaining.current -= Date.now() - start;
    };
  }, [hover, focus, dismiss]);
  const undo = async () => {
    for (const b of books) await changePaper(b.paper.id, restorePaper);
    dismiss();
  };
  return (
    <div
      className="fixed bottom-6 left-1/2 z-20 -translate-x-1/2"
      onPointerEnter={() => {
        pause(true);
      }}
      onPointerLeave={() => {
        pause(false);
      }}
      onBlur={() => {
        hold(false);
      }}
      onFocus={() => {
        hold(true);
      }}
    >
      {error && <p role="alert">{error}</p>}
      <UndoNotice
        message={
          books.some((b) => b.paper.source.kind === 'zotero')
            ? 'Removed here. Zotero keeps the original.'
            : 'Moved to Recently removed'
        }
        onUndo={() => {
          run(undo);
        }}
      />
    </div>
  );
};
