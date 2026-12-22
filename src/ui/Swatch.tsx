import { clsx } from 'clsx';
import { FOCUS_RING } from './focusRing';
import { HIGHLIGHT_FILL, type HighlightColour } from './highlightColour';
import type { ControlSize } from './ui.types';

export interface SwatchProps {
  label: string;
  colour: HighlightColour;
  pressed?: boolean;
  size?: ControlSize;
  /** A smaller square, to sit beside icons in a toolbar. */
  small?: boolean;
  onClick: () => void;
}

const squareSize = (size: ControlSize, small?: boolean) => {
  if (size === 'touch') return small ? 'size-[22px]' : 'size-7';
  return small ? 'size-4' : 'size-5';
};

/** The square is small, the button around it is not. */
export const Swatch = ({
  label,
  colour,
  pressed,
  size = 'compact',
  small,
  onClick,
}: SwatchProps) => (
  <button
    type="button"
    aria-label={label}
    title={label}
    aria-pressed={pressed}
    className={clsx(
      'inline-flex shrink-0 cursor-pointer items-center justify-center',
      size === 'touch' ? 'size-11' : 'size-7',
      FOCUS_RING,
    )}
    onClick={onClick}
  >
    <span
      aria-hidden="true"
      className={clsx(
        'border border-ink/20',
        squareSize(size, small),
        HIGHLIGHT_FILL[colour],
        pressed && 'ring-1 ring-ink ring-offset-2 ring-offset-paper',
      )}
    />
  </button>
);
