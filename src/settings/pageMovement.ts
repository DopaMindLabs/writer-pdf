import type { Choice } from '@/ui/ui.types';
import type { PageMovement } from './settings.types';

export const PAGE_MOVEMENT: readonly Choice<PageMovement>[] = [
  { value: 'scroll', label: 'Scrolling' },
  { value: 'one', label: 'One page' },
  { value: 'two', label: 'Two pages' },
];
