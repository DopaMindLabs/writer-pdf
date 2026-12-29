import { GripVerticalIcon, IconButton } from '@dopamindlabs/writer-ui';
import { FOCUS_RING } from './focusRing';

export interface DragHandleProps {
  /** What moves, for the button's name. */
  name: string;
  onMove: (step: -1 | 1) => void;
}

/** Moves a row with the arrow keys. Dragging belongs to the list that holds it. */
export const DragHandle = ({ name, onMove }: DragHandleProps) => (
  <IconButton
    icon={GripVerticalIcon}
    strokeWidth={1.5}
    label={`Move ${name}`}
    title="Drag to move"
    className={`w-auto cursor-grab focus-visible:ring-0 ${FOCUS_RING}`}
    onKeyDown={(event) => {
      if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
      event.preventDefault();
      onMove(event.key === 'ArrowUp' ? -1 : 1);
    }}
  />
);
