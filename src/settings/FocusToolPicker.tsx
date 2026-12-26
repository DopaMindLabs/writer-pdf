import { Icon, type IconName } from '@dopamindlabs/writer-ui/icon';
import { Chip } from '@dopamindlabs/writer-ui/Chip';
import { FOCUS_RING } from '@/ui/focusRing';
import type { FocusTool } from './settings.types';

export interface FocusToolPickerProps {
  value: readonly FocusTool[];
  onChange: (value: readonly FocusTool[]) => void;
}

const TOOLS: readonly { id: FocusTool; name: string; icon: IconName }[] = [
  { id: 'highlight', name: 'Highlight', icon: 'highlight' },
  { id: 'note', name: 'Add note', icon: 'addNote' },
  { id: 'undo', name: 'Undo', icon: 'undo' },
  { id: 'find', name: 'Find', icon: 'search' },
  { id: 'pen', name: 'Pen', icon: 'pen' },
  { id: 'box', name: 'Box a figure', icon: 'boxSelect' },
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
