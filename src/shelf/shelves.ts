import type { Choice } from '@/ui/ui.types';

export type Shelf = 'reading' | 'toRead' | 'finished';

export const SHELVES: readonly Choice<Shelf>[] = [
  { value: 'reading', label: 'Reading' },
  { value: 'toRead', label: 'To read' },
  { value: 'finished', label: 'Finished' },
];
