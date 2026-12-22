import { clsx } from 'clsx';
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
  <div role="group" aria-label="Show" className="flex items-center gap-1">
    <button
      type="button"
      aria-pressed={value === undefined}
      className={clsx(
        'mr-1 h-7 cursor-pointer border px-3 text-xs',
        value === undefined ? 'border-ink bg-ink text-paper' : 'border-rule text-ink',
        FOCUS_RING,
      )}
      onClick={() => {
        onChange(undefined);
      }}
    >
      All
    </button>
    {colours.map(({ colour, name }) => (
      <Swatch
        key={colour}
        label={name}
        colour={colour}
        pressed={colour === value}
        onClick={() => {
          onChange(colour);
        }}
      />
    ))}
  </div>
);
