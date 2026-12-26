import { Chip } from '@dopamindlabs/writer-ui/Chip';
import { FOCUS_RING } from '@/ui/focusRing';
import type { HighlightColour, NamedColour } from '@/ui/highlightColour';
import { Swatch } from '@/ui/Swatch';

export interface ColourFilterProps {
  colours: readonly NamedColour[];
  /** Undefined shows every colour. */
  value: HighlightColour | undefined;
  onChange: (value: HighlightColour | undefined) => void;
}

export const ColourFilter = ({ colours, value, onChange }: ColourFilterProps) => (
  <div role="group" aria-label="Show" className="flex items-center gap-1.5">
    <Chip
      active={value === undefined}
      className={`mr-0.5 h-7 cursor-pointer px-3 tracking-normal ${FOCUS_RING}`}
      onClick={() => {
        onChange(undefined);
      }}
    >
      All
    </Chip>
    {colours.map(({ colour, name }) => (
      <Swatch
        key={colour}
        label={name}
        colour={colour}
        square="large"
        pressed={colour === value}
        onClick={() => {
          onChange(colour);
        }}
      />
    ))}
  </div>
);
