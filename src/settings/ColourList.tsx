import { ButtonBase } from '@dopamindlabs/writer-ui/ButtonBase';
import { Icon, PlusIcon } from '@dopamindlabs/writer-ui';
import { FOCUS_RING } from '@/ui/focusRing';
import { HIGHLIGHT_COLOURS, type HighlightColour, type NamedColour } from '@/ui/highlightColour';
import { ColourRow } from './ColourRow';
import { moveItem } from './moveItem';

export interface ColourListProps {
  colours: readonly NamedColour[];
  onChange: (colours: readonly NamedColour[]) => void;
}

const nextColour = (colour: HighlightColour): HighlightColour => {
  const next = HIGHLIGHT_COLOURS.indexOf(colour) + 1;
  return HIGHLIGHT_COLOURS[next % HIGHLIGHT_COLOURS.length];
};

/** Gives one row the next colour. A row that already has it takes the old one. */
const changeColour = (
  colours: readonly NamedColour[],
  changed: NamedColour,
): readonly NamedColour[] => {
  const wanted = nextColour(changed.colour);
  return colours.map((item) => {
    if (item.id === changed.id) return { ...item, colour: wanted };
    return item.colour === wanted ? { ...item, colour: changed.colour } : item;
  });
};

/** Each colour is used once, so a name always means one colour. */
export const ColourList = ({ colours, onChange }: ColourListProps) => {
  const free = HIGHLIGHT_COLOURS.find((colour) => !colours.some((item) => item.colour === colour));
  return (
    <>
      <ul>
        {colours.map((item, index) => (
          <ColourRow
            key={item.id}
            item={item}
            shortcut={index + 1}
            last={colours.length === 1}
            onRename={(name) => {
              onChange(colours.map((other) => (other.id === item.id ? { ...other, name } : other)));
            }}
            onChangeColour={() => {
              onChange(changeColour(colours, item));
            }}
            onMove={(step) => {
              onChange(moveItem(colours, index, step));
            }}
            onRemove={() => {
              onChange(colours.filter((other) => other.id !== item.id));
            }}
          />
        ))}
      </ul>
      {free ? (
        <ButtonBase
          className={`flex h-13 cursor-pointer items-center gap-3.5 text-field text-ink ${FOCUS_RING}`}
          onClick={() => {
            onChange([...colours, { id: crypto.randomUUID(), colour: free, name: 'New colour' }]);
          }}
        >
          <Icon icon={PlusIcon} size={14} strokeWidth={1.5} />
          Add a colour
        </ButtonBase>
      ) : null}
    </>
  );
};
