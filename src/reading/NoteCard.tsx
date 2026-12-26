import { TextArea } from '@dopamindlabs/writer-ui/TextArea';
import { Button } from '@/ui/Button';
import { ChipGroup } from '@/ui/ChipGroup';
import { ColourSelect } from '@/ui/ColourSelect';
import type { HighlightColour, NamedColour } from '@/ui/highlightColour';
import { IconButton } from '@/ui/IconButton';
import type { Choice } from '@/ui/ui.types';

export type NoteKind = 'comment' | 'private';

const KINDS: readonly Choice<NoteKind>[] = [
  { value: 'comment', label: 'Comment in Zotero' },
  { value: 'private', label: 'Private note' },
];

export interface NoteCardProps {
  colours: readonly NamedColour[];
  colour: HighlightColour;
  note: string;
  onColourChange: (colour: HighlightColour) => void;
  onNoteChange: (note: string) => void;
  onTag: () => void;
  onDelete: () => void;
  /** For a Zotero paper: a comment goes to Zotero, a private note stays here. */
  kind?: NoteKind;
  onKindChange?: (kind: NoteKind) => void;
  onCancel: () => void;
  onSave: () => void;
}

export const NoteCard = (props: NoteCardProps) => (
  <section
    role="dialog"
    aria-label="Note"
    className="w-100 max-w-full border border-rule bg-paper py-3 pr-3.5 pl-4 shadow-popover"
  >
    <div className="flex items-center gap-0.5">
      <ColourSelect colours={props.colours} value={props.colour} onChange={props.onColourChange} />
      <span className="flex-1" />
      <IconButton label="Tag" icon="tag" onClick={props.onTag} />
      <IconButton label="Delete" icon="delete" onClick={props.onDelete} />
    </div>
    {props.kind && props.onKindChange ? (
      <div className="mt-2">
        <ChipGroup
          label="Who sees it"
          choices={KINDS}
          value={props.kind}
          onChange={props.onKindChange}
        />
      </div>
    ) : null}
    <TextArea
      variant="bare"
      aria-label="Note text"
      value={props.note}
      className="my-2 block h-19 w-full resize-none text-field leading-6 text-ink outline-none focus-visible:shadow-[inset_0_-1px_var(--ink)]"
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
