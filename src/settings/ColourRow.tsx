import { TextField } from '@dopamindlabs/writer-ui/TextField';
import { Kbd } from '@dopamindlabs/writer-ui/Kbd';
import { MinusIcon } from '@dopamindlabs/writer-ui';
import { DragHandle } from '@/ui/DragHandle';
import type { NamedColour } from '@/ui/highlightColour';
import { IconButton } from '@/ui/IconButton';
import { Swatch } from '@/ui/Swatch';

export interface ColourRowProps {
  item: NamedColour;
  /** The number key that highlights in this colour. */
  shortcut: number;
  onRename: (name: string) => void;
  onChangeColour: () => void;
  onMove: (step: -1 | 1) => void;
  onRemove: () => void;
  readonly last: boolean;
}

export const ColourRow = (props: ColourRowProps) => {
  const { item, shortcut, onRename, onChangeColour, onMove, onRemove } = props;
  return (
    <li className="flex h-13 items-center gap-3.5 border-b border-rule-s">
      <DragHandle name={item.name} onMove={onMove} />
      <Swatch
        label={`Change colour of ${item.name}`}
        colour={item.colour}
        onClick={onChangeColour}
      />
      <TextField
        variant="bare"
        aria-label={`Name of colour ${String(shortcut)}`}
        value={item.name}
        className="h-8 min-w-0 flex-1 focus-visible:shadow-[inset_0_-1px_var(--ink)]"
        onChange={(event) => {
          onRename(event.target.value);
        }}
      />
      <Kbd
        className="size-6 border border-rule text-center leading-[22px]"
        keys={String(shortcut)}
      />
      <IconButton label={`Take ${item.name} off`} icon={MinusIcon} disabled={props.last} onClick={onRemove} />
    </li>
  );
};
