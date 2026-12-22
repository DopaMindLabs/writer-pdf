import { GripVertical } from 'lucide-react';
import { FOCUS_RING } from './focusRing';

export interface DragHandleProps {
  /** What moves, for the button's name. */
  name: string;
  onMove: (step: -1 | 1) => void;
}

/** Moves a row with the arrow keys. Dragging belongs to the list that holds it. */
export const DragHandle = ({ name, onMove }: DragHandleProps) => (
  <button
    type="button"
    aria-label={`Move ${name}`}
    title="Drag to move"
    className={`flex h-7 cursor-grab items-center text-ink-3 ${FOCUS_RING}`}
    onKeyDown={(event) => {
      if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
      event.preventDefault();
      onMove(event.key === 'ArrowUp' ? -1 : 1);
    }}
  >
    <GripVertical aria-hidden="true" size={14} strokeWidth={1.5} />
  </button>
);
