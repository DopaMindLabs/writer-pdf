import { Minus } from 'lucide-react';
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
      <input
        aria-label={`Name of colour ${String(shortcut)}`}
        value={item.name}
        className="h-8 min-w-0 flex-1 bg-transparent text-sm text-ink outline-none focus-visible:shadow-[inset_0_-1px_var(--ink)]"
        onChange={(event) => {
          onRename(event.target.value);
        }}
      />
      <kbd className="size-6 border border-rule text-center font-sans text-xs leading-[22px] text-ink-3">
        {shortcut}
      </kbd>
      <IconButton label={`Take ${item.name} off`} icon={Minus} disabled={props.last} onClick={onRemove} />
    </li>
  );
};
