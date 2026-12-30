import { useLayoutEffect, useState, type RefObject } from 'react';
import { computeStripPosition, type StripPosition } from './computeStripPosition.js';
import type { SelectionCapture } from './core/types.js';

/**
 * Measures the strip and positions it against the page box. Re-runs when the
 * capture, page or note-editor state changes (the note editor is taller).
 * Returns null until the first measured pass so the caller can hide the strip.
 */
export const useStripPosition = (
  ref: RefObject<HTMLDivElement | null>,
  { pageEl, capture }: { readonly pageEl: HTMLElement; readonly capture: SelectionCapture },
  noteOpen: boolean,
): StripPosition | null => {
  const [pos, setPos] = useState<StripPosition | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const pageBox = pageEl.getBoundingClientRect();
    const stripBox = el.getBoundingClientRect();
    setPos(computeStripPosition(capture, pageBox, stripBox));
  }, [ref, capture, pageEl, noteOpen]);
  return pos;
};
