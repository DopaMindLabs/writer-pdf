import { useRef, useState } from 'react';
import { cite } from '@dopamindlabs/writer-pdf/citations';
import { useTextSelection, type SelectionCapture } from '@dopamindlabs/writer-pdf/annotations';
import type { Mark } from '@dopamindlabs/writer-pdf/library';
import { deleteMark, saveMark } from '@dopamindlabs/writer-pdf/zotero';
import { useTask, useConnection } from '@dopamindlabs/writer-pdf/zotero-ui';
import type { MarkingTool } from './reading.types';
import type { SelectionAction } from './SelectionTools';
import type { Preferences } from '@/settings/preferences';
import { hex } from './colours';
import { bookReference } from '@/bookReference';
import { controller, marksFor, type Book } from '@/library';

const quotation = (selection: SelectionCapture, b: Book, prefs: Preferences) => {
  const { style, addPage, quotationMarks } = prefs.citations;
  const where = cite(bookReference(b), style, addPage ? selection.page : undefined);
  const text = quotationMarks ? '“' + selection.quote + '”' : selection.quote;
  return text + ' ' + where.inline;
};
const useActions = (book: Book) => {
  const { run, error } = useTask();
  const { client } = useConnection(controller);
  // The reader can open with marks imported from other devices. Undo is session-local.
  const history = useRef<string[]>([]);
  const undone = useRef<Mark[]>([]);
  const save = (mark: Mark, repeat = false) => {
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
export const useMarking = (book: Book, prefs: Preferences) => {
  const containerRef = useRef<HTMLElement>(null);
  const [selection, select] = useState<SelectionCapture>();
  const [tool, choose] = useState<MarkingTool>(prefs.highlights.highlightAtOnce ? 'highlight' : 'select');
  const [index, next] = useState(0);
  const actions = useActions(book);
  const colour = prefs.highlights.colours[index];
  const color = hex[colour.colour];
  const clear = () => {
    select(undefined);
    window.getSelection()?.removeAllRanges();
  };
  const mark = (kind: Mark['kind'], chosen = color, capture = selection) => {
    if (!capture) return;
    const note = kind === 'note' ? window.prompt('Comment on the highlighted text') : '';
    if (note === null) return;
    actions.save({
      ...capture,
      kind: kind === 'note' ? 'highlight' : kind,
      id: crypto.randomUUID(),
      color: chosen,
      note,
      createdAt: Date.now(),
    });
    clear();
  };
  const perform = (action: SelectionAction) => {
    if (!selection) return;
    if (action === 'cite' || action === 'copy') {
      const value = action === 'cite' ? quotation(selection, book, prefs) : selection.quote;
      actions.run(() => navigator.clipboard.writeText(value));
      clear();
    } else mark(action === 'strike' ? 'strikethrough' : action);
  };
  useTextSelection({
    containerRef,
    onCapture: (capture) => {
      if (tool === 'highlight' || tool === 'underline' || tool === 'note') mark(tool, color, capture);
      else select(capture);
    },
  });
  const cycle = () => {
    next((index + 1) % prefs.highlights.colours.length);
  };
  return { containerRef, selection, mark, perform, clear, cycle, colour, color, tool, choose, ...actions };
};
export type Marking = ReturnType<typeof useMarking>;
