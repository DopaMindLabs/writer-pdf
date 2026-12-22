import { clsx } from 'clsx';
import { Redo2, Undo2 } from 'lucide-react';
import type { NamedColour } from '@/ui/highlightColour';
import { IconButton } from '@/ui/IconButton';
import { Swatch } from '@/ui/Swatch';
import { ToolbarDivider } from '@/ui/ToolbarDivider';
import type { ControlSize } from '@/ui/ui.types';
import { MARKING_TOOLS } from './markingToolList';
import type { MarkingTool } from './reading.types';

export interface MarkingToolsProps {
  tool: MarkingTool;
  colour: Pick<NamedColour, 'colour' | 'name'>;
  /** Leave out to show every tool. */
  shown?: readonly MarkingTool[];
  /** A column with larger buttons suits a tablet, a row suits a desktop. */
  direction?: 'row' | 'column';
  size?: ControlSize;
  onToolChange: (tool: MarkingTool) => void;
  onColour: () => void;
  onUndo: () => void;
  onRedo: () => void;
}

export const MarkingTools = (props: MarkingToolsProps) => {
  const { tool, colour, shown, direction = 'row', size = 'compact' } = props;
  const row = direction === 'row';
  return (
    <div
      role="toolbar"
      aria-label="Marking tools"
      aria-orientation={row ? 'horizontal' : 'vertical'}
      className={clsx(
        'inline-flex items-center gap-0.5 border border-rule bg-paper p-1',
        !row && 'flex-col',
      )}
    >
      {MARKING_TOOLS.filter(({ id }) => !shown || shown.includes(id)).map(({ id, name, icon }) => (
        <IconButton
          key={id}
          label={name}
          icon={icon}
          size={size}
          pressed={id === tool}
          onClick={() => {
            props.onToolChange(id);
          }}
        />
      ))}
      <ToolbarDivider upright={row} />
      <Swatch
        label={`Colour, ${colour.name}`}
        colour={colour.colour}
        size={size}
        small
        onClick={props.onColour}
      />
      <ToolbarDivider upright={row} />
      <IconButton label="Undo" icon={Undo2} size={size} onClick={props.onUndo} />
      <IconButton label="Redo" icon={Redo2} size={size} onClick={props.onRedo} />
    </div>
  );
};
