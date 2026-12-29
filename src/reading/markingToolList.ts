import {
  EraserIcon,
  HighlighterIcon,
  MessageSquarePlusIcon,
  PenLineIcon,
  SquareDashedIcon,
  TextCursorIcon,
  UnderlineIcon,
  type IconSource,
} from '@dopamindlabs/writer-ui';
import type { MarkingTool } from './reading.types';

export interface MarkingToolEntry {
  id: MarkingTool;
  name: string;
  icon: IconSource;
}

export const MARKING_TOOLS: readonly MarkingToolEntry[] = [
  { id: 'select', name: 'Select text', icon: TextCursorIcon },
  { id: 'highlight', name: 'Highlight', icon: HighlighterIcon },
  { id: 'underline', name: 'Underline', icon: UnderlineIcon },
  { id: 'note', name: 'Add note', icon: MessageSquarePlusIcon },
  { id: 'box', name: 'Box a figure', icon: SquareDashedIcon },
  { id: 'pen', name: 'Pen', icon: PenLineIcon },
  { id: 'eraser', name: 'Eraser', icon: EraserIcon },
];
