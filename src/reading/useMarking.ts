import { useRef, useState } from 'react';
import { cite } from '@dopamindlabs/writer-pdf/citations';
import { useTextSelection, type SelectionCapture } from '@dopamindlabs/writer-pdf/annotations';
import type { Mark } from '@dopamindlabs/writer-pdf/library';
import { useCapture } from './useCapture';
import { useActions } from './useActions';
import type { MarkingTool } from './reading.types';
import type { SelectionAction } from './SelectionTools';
import type { Preferences } from '@/settings/preferences';
import { hex } from './colours';
import { bookReference } from '@/bookReference';
import type { Book } from '@/library';

const quotation = (selection: SelectionCapture, b: Book, prefs: Preferences) => {
  const { style, addPage, quotationMarks } = prefs.citations;
  const where = cite(bookReference(b), style, addPage ? selection.page : undefined);
  const text = quotationMarks ? '“' + selection.quote + '”' : selection.quote;
  return text + ' ' + where.inline;
};
export const useMarking = (book: Book, prefs: Preferences) => {
  const containerRef = useRef<HTMLElement>(null);
  const { selection, select, clear, complete } = useCapture();
  const [tool, choose] = useState<MarkingTool>(prefs.highlights.highlightAtOnce ? 'highlight' : 'select');
  const [index, next] = useState(0);
  const actions = useActions(book);
  const colour = prefs.highlights.colours[index];
  const color = hex[colour.colour];
  const mark = (kind: Mark['kind'], chosen = color, capture = selection) => {
    if (!capture) return;
    const note = kind === 'note' ? window.prompt('Comment on the highlighted text') : '';
    if (note === null) return;
    actions.save(
      {
        ...capture,
        kind: kind === 'note' ? 'highlight' : kind,
        id: crypto.randomUUID(),
        color: chosen,
        note,
        createdAt: Date.now(),
      },
      false,
      () => {
        complete(capture);
      },
    );
  };
  const perform = (action: SelectionAction) => {
    if (!selection) return;
    if (action === 'cite' || action === 'copy') {
      const value = action === 'cite' ? quotation(selection, book, prefs) : selection.quote;
      actions.run(async () => {
        await navigator.clipboard.writeText(value);
        complete(selection);
      });
    } else mark(action === 'strike' ? 'strikethrough' : action);
  };
  useTextSelection({
    containerRef,
    onCapture: (capture) => {
      select(capture);
      if (tool === 'highlight' || tool === 'underline' || tool === 'note') mark(tool, color, capture);
    },
  });
  const cycle = () => {
    next((index + 1) % prefs.highlights.colours.length);
  };
  return { containerRef, selection, mark, perform, clear, cycle, colour, color, tool, choose, ...actions };
};
export type Marking = ReturnType<typeof useMarking>;
