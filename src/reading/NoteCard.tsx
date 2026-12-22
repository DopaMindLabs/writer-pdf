import { Tag, Trash2 } from 'lucide-react';
import { Button } from '@/ui/Button';
import type { HighlightColour, NamedColour } from '@/ui/highlightColour';
import { IconButton } from '@/ui/IconButton';
import { Swatch } from '@/ui/Swatch';

export interface NoteCardProps {
  colours: readonly NamedColour[];
  colour: HighlightColour;
  note: string;
  onColourChange: (colour: HighlightColour) => void;
  onNoteChange: (note: string) => void;
  onTag: () => void;
  onDelete: () => void;
  onCancel: () => void;
  onSave: () => void;
}

export const NoteCard = (props: NoteCardProps) => (
  <section
    role="dialog"
    aria-label="Note"
    className="w-100 max-w-full border border-rule bg-paper py-3 pr-3.5 pl-4 shadow-popover"
  >
    <div className="-ml-1 flex items-center gap-0.5">
      {props.colours.map(({ colour, name }) => (
        <Swatch
          key={colour}
          label={name}
          colour={colour}
          pressed={colour === props.colour}
          onClick={() => {
            props.onColourChange(colour);
          }}
        />
      ))}
      <span className="flex-1" />
      <IconButton label="Tag" icon={Tag} onClick={props.onTag} />
      <IconButton label="Delete" icon={Trash2} onClick={props.onDelete} />
    </div>
    <textarea
      aria-label="Note text"
      value={props.note}
      className="my-2 block h-19 w-full resize-none bg-transparent font-serif text-base leading-6 text-ink outline-none focus-visible:shadow-[inset_0_-1px_var(--ink)]"
      onChange={(event) => {
        props.onNoteChange(event.target.value);
      }}
    />
    <div className="flex justify-end gap-2.5">
      <Button onClick={props.onCancel}>Cancel</Button>
      <Button kind="primary" onClick={props.onSave}>
        Save
      </Button>
    </div>
  </section>
);
