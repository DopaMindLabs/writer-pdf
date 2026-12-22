import {
  Eraser,
  Highlighter,
  MessageSquarePlus,
  PenLine,
  SquareDashed,
  TextCursor,
  Underline,
  type LucideIcon,
} from 'lucide-react';
import type { MarkingTool } from './reading.types';

export interface MarkingToolEntry {
  id: MarkingTool;
  name: string;
  icon: LucideIcon;
}

export const MARKING_TOOLS: readonly MarkingToolEntry[] = [
  { id: 'select', name: 'Select text', icon: TextCursor },
  { id: 'highlight', name: 'Highlight', icon: Highlighter },
  { id: 'underline', name: 'Underline', icon: Underline },
  { id: 'note', name: 'Add note', icon: MessageSquarePlus },
  { id: 'box', name: 'Box a figure', icon: SquareDashed },
  { id: 'pen', name: 'Pen', icon: PenLine },
  { id: 'eraser', name: 'Eraser', icon: Eraser },
];
