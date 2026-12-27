import { Swatch as WriterSwatch } from '@dopamindlabs/writer-ui/Swatch';
import { cn } from '@dopamindlabs/writer-ui/cn';
import { FOCUS_RING } from './focusRing';
import type { HighlightColour } from './highlightColour';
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
  if (size === 'touch') return small ? 'size-11 border-[11px]' : 'size-11 border-8';
  return small ? 'size-7 border-[6px]' : 'size-7 border-4';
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
  <WriterSwatch
    label={label}
    colour={`var(--swatch-${colour})`}
    selected={pressed}
    onSelect={onClick}
    className={cn(
      'cursor-pointer border-transparent bg-clip-padding inset-ring-1 inset-ring-ink/20',
      squareSize(size, small),
      FOCUS_RING,
    )}
  />
);
