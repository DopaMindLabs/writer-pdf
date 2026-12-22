import { Copy, MessageSquarePlus, Quote, Strikethrough, Underline } from 'lucide-react';
import type { HighlightColour, NamedColour } from '@/ui/highlightColour';
import { IconButton } from '@/ui/IconButton';
import { Swatch } from '@/ui/Swatch';
import { ToolbarDivider } from '@/ui/ToolbarDivider';

export type SelectionAction = 'underline' | 'strike' | 'note' | 'copy' | 'cite';

export interface SelectionToolsProps {
  colours: readonly NamedColour[];
  /** The colour the chosen text already has. */
  current?: HighlightColour;
  onHighlight: (colour: HighlightColour) => void;
  onAction: (action: SelectionAction) => void;
}

export const SelectionTools = ({
  colours,
  current,
  onHighlight,
  onAction,
}: SelectionToolsProps) => {
  const act = (action: SelectionAction) => () => {
    onAction(action);
  };
  return (
    <div
      role="toolbar"
      aria-label="Chosen text"
      className="inline-flex items-center gap-0.5 border border-rule bg-paper p-1 shadow-popover"
    >
      {colours.map(({ colour, name }) => (
        <Swatch
          key={colour}
          label={`Highlight, ${name}`}
          colour={colour}
          pressed={colour === current}
          onClick={() => {
            onHighlight(colour);
          }}
        />
      ))}
      <ToolbarDivider />
      <IconButton label="Underline" icon={Underline} onClick={act('underline')} />
      <IconButton label="Strike through" icon={Strikethrough} onClick={act('strike')} />
      <ToolbarDivider />
      <IconButton label="Add note" icon={MessageSquarePlus} onClick={act('note')} />
      <IconButton label="Copy" icon={Copy} onClick={act('copy')} />
      <IconButton label="Copy with citation" icon={Quote} onClick={act('cite')} />
    </div>
  );
};
