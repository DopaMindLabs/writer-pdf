import type { IconName } from '@dopamindlabs/writer-ui/icon';
import type { MarkingTool } from './reading.types';

export interface MarkingToolEntry {
  id: MarkingTool;
  name: string;
  icon: IconName;
}

export const MARKING_TOOLS: readonly MarkingToolEntry[] = [
  { id: 'select', name: 'Select text', icon: 'selectText' },
  { id: 'highlight', name: 'Highlight', icon: 'highlight' },
  { id: 'underline', name: 'Underline', icon: 'underline' },
  { id: 'note', name: 'Add note', icon: 'addNote' },
  { id: 'box', name: 'Box a figure', icon: 'boxSelect' },
  { id: 'pen', name: 'Pen', icon: 'pen' },
  { id: 'eraser', name: 'Eraser', icon: 'erase' },
];
