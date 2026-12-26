import { Swatch as WriterSwatch } from '@dopamindlabs/writer-ui/Swatch';
import { cn } from '@dopamindlabs/writer-ui/cn';
import { FOCUS_RING } from './focusRing';
import type { HighlightColour } from './highlightColour';
import type { ControlSize } from './ui.types';

/** `small` sits beside icons, `medium` in a row of colours, `large` in a filter. */
type SquareSize = 'small' | 'medium' | 'large';

export interface SwatchProps {
  label: string;
  colour: HighlightColour;
  pressed?: boolean;
  size?: ControlSize;
  square?: SquareSize;
  onClick: () => void;
}

/* The space around each square makes up the size of an icon button, and it can be pressed too. */
const SQUARE: Record<ControlSize, Record<SquareSize, string>> = {
  compact: {
    small: 'm-1.5 size-4 after:-inset-1.75',
    medium: 'm-1 size-5 after:-inset-1.25',
    large: 'm-0.5 size-6 after:-inset-0.75',
  },
  touch: {
    small: 'm-2.75 size-5.5 after:-inset-3',
    medium: 'm-1.75 size-7.5 after:-inset-2',
    large: 'm-1 size-9 after:-inset-1.25',
  },
};

export const Swatch = ({
  label,
  colour,
  pressed,
  size = 'compact',
  square = 'medium',
  onClick,
}: SwatchProps) => (
  <WriterSwatch
    label={label}
    colour={`var(--swatch-${colour})`}
    selected={pressed}
    onSelect={onClick}
    className={cn(
      "relative cursor-pointer after:absolute after:content-['']",
      SQUARE[size][square],
      FOCUS_RING,
      'focus-visible:outline-offset-4',
    )}
  />
);
