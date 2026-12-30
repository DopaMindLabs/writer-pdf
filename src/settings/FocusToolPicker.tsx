import {
  HighlighterIcon,
  Icon,
  MessageSquarePlusIcon,
  PenLineIcon,
  SearchIcon,
  SquareDashedIcon,
  UndoIcon,
  type IconSource,
} from '@dopamindlabs/writer-ui';
import { Chip } from '@dopamindlabs/writer-ui/Chip';
import { FOCUS_RING } from '@/ui/focusRing';
import type { FocusTool } from './settings.types';

export interface FocusToolPickerProps {
  value: readonly FocusTool[];
  onChange: (value: readonly FocusTool[]) => void;
}

const TOOLS: readonly { id: FocusTool; name: string; icon: IconSource }[] = [
  { id: 'highlight', name: 'Highlight', icon: HighlighterIcon },
  { id: 'note', name: 'Add note', icon: MessageSquarePlusIcon },
  { id: 'undo', name: 'Undo', icon: UndoIcon },
  { id: 'find', name: 'Find', icon: SearchIcon },
  { id: 'pen', name: 'Pen', icon: PenLineIcon },
  { id: 'box', name: 'Box a figure', icon: SquareDashedIcon },
];

export const FocusToolPicker = ({ value, onChange }: FocusToolPickerProps) => (
  <div role="group" aria-label="Keep on screen" className="flex flex-wrap gap-1.5">
    {TOOLS.map(({ id, name, icon }) => {
      const kept = value.includes(id);
      return (
        <Chip
          key={id}
          active={kept}
          className={`h-7 cursor-pointer gap-1.5 px-3 tracking-normal ${FOCUS_RING}`}
          onClick={() => {
            onChange(kept ? value.filter((tool) => tool !== id) : [...value, id]);
          }}
        >
          <Icon icon={icon} size={14} strokeWidth={1.5} />
          {name}
        </Chip>
      );
    })}
  </div>
);
