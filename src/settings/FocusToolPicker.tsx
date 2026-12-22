import { clsx } from 'clsx';
import {
  Highlighter,
  MessageSquarePlus,
  PenLine,
  Search,
  SquareDashed,
  Undo2,
  type LucideIcon,
} from 'lucide-react';
import { FOCUS_RING } from '@/ui/focusRing';
import type { FocusTool } from './settings.types';

export interface FocusToolPickerProps {
  value: readonly FocusTool[];
  onChange: (value: readonly FocusTool[]) => void;
}

const TOOLS: readonly { id: FocusTool; name: string; icon: LucideIcon }[] = [
  { id: 'highlight', name: 'Highlight', icon: Highlighter },
  { id: 'note', name: 'Add note', icon: MessageSquarePlus },
  { id: 'undo', name: 'Undo', icon: Undo2 },
  { id: 'find', name: 'Find', icon: Search },
  { id: 'pen', name: 'Pen', icon: PenLine },
  { id: 'box', name: 'Box a figure', icon: SquareDashed },
];

export const FocusToolPicker = ({ value, onChange }: FocusToolPickerProps) => (
  <div role="group" aria-label="Keep on screen" className="flex flex-wrap gap-1.5">
    {TOOLS.map(({ id, name, icon: Icon }) => {
      const kept = value.includes(id);
      return (
        <button
          key={id}
          type="button"
          aria-pressed={kept}
          className={clsx(
            'flex h-8 cursor-pointer items-center gap-1.5 border px-3 text-xs',
            kept ? 'border-ink bg-ink text-paper' : 'border-rule text-ink',
            FOCUS_RING,
          )}
          onClick={() => {
            onChange(kept ? value.filter((tool) => tool !== id) : [...value, id]);
          }}
        >
          <Icon aria-hidden="true" size={14} strokeWidth={1.5} />
          {name}
        </button>
      );
    })}
  </div>
);
