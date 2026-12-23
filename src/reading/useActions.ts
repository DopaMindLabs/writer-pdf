import { useRef } from 'react';
import type { Mark } from '@dopamindlabs/writer-pdf/library';
import { deleteMark, saveMark } from '@dopamindlabs/writer-pdf/zotero';
import { useTask, useConnection } from '@dopamindlabs/writer-pdf/zotero-ui';
import { controller, marksFor, type Book } from '@/library';

export const useActions = (book: Book) => {
  const { run, error } = useTask();
  const { client } = useConnection(controller);
  // The reader can open with marks imported from other devices. Undo is session-local.
  const history = useRef<string[]>([]);
  const undone = useRef<Mark[]>([]);
  const save = (mark: Mark, repeat = false, onSaved?: () => void) => {
    run(async () => {
      if (book.paper.source.kind === 'zotero' && mark.kind !== 'strikethrough' && !client?.permissions.write)
        throw new Error('Zotero is read only');
      let saved = mark.id;
      await controller.change(book.paper.id, (state) => {
        const next = saveMark(state, mark, book.scan?.frames[mark.page - 1]);
        if (next.queue.length > state.queue.length) saved = next.queue.at(-1)?.key ?? mark.id;
        return next;
      });
      history.current = history.current.slice(-99).concat(saved);
      if (repeat) undone.current.pop();
      else undone.current = [];
      onSaved?.();
    });
  };
  const remove = (mark: Mark) => {
    run(async () => {
      if (mark.remoteKey && !window.confirm('Delete this annotation from Zotero? You can recover it for 30 days.'))
        return;
      await controller.change(book.paper.id, (state) => deleteMark(state, mark, true));
      history.current = history.current.filter((id) => id !== mark.id);
      undone.current = undone.current.slice(-99).concat(mark);
    });
  };
  const undo = () => {
    const marks = marksFor(book);
    const id = history.current.findLast((key) => marks.some((mark) => mark.id === key));
    const last = marks.find((mark) => mark.id === id);
    if (last) remove(last);
  };
  const redo = () => {
    const last = undone.current.at(-1);
    if (last) save({ ...last, remoteKey: undefined, id: crypto.randomUUID() }, true);
  };
  return { save, remove, undo, redo, error, run };
};
