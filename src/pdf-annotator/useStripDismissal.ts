import { useEffect, type RefObject } from 'react';

/**
 * Dismisses the strip on `Escape` (unless the note editor is open) and on a
 * `pointerdown` outside it. Listeners are torn down on unmount.
 */
export const useStripDismissal = (
  ref: RefObject<HTMLDivElement | null>,
  onDismiss: () => void,
  noteOpen: boolean,
): void => {
  useEffect(() => {
    const onPointerDown = (event: PointerEvent): void => {
      if (ref.current && event.target instanceof Node && !ref.current.contains(event.target)) onDismiss();
    };
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape' && !noteOpen) onDismiss();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [ref, onDismiss, noteOpen]);
};
