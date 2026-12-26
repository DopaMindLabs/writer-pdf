import { cn } from '@dopamindlabs/writer-ui/cn';
import { Select } from '@dopamindlabs/writer-ui/Select';
import { HIGHLIGHT_FILL, type HighlightColour, type NamedColour } from './highlightColour';

export interface ColourSelectProps {
  colours: readonly NamedColour[];
  value: HighlightColour;
  onChange: (value: HighlightColour) => void;
}

/** The colour of one highlight, by the name the reader gave it. */
export const ColourSelect = ({ colours, value, onChange }: ColourSelectProps) => (
  <span className="flex items-center gap-2.5">
    <span
      aria-hidden="true"
      className={cn('size-4 shrink-0 border border-rule', HIGHLIGHT_FILL[value])}
    />
    <Select
      aria-label="Colour"
      value={value}
      options={colours.map(({ colour, name }) => ({ value: colour, label: name }))}
      className="w-auto border-0 focus-within:outline-2 focus-within:outline-ink [&_select]:h-7 [&_select]:cursor-pointer [&_select]:text-control [&_svg]:stroke-[1.5]"
      onChange={(event) => {
        const next = colours.find(({ colour }) => colour === event.target.value);
        if (next) onChange(next.colour);
      }}
    />
  </span>
);
