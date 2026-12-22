import type { Choice } from '@/ui/ui.types';
import type { FocusPreferences } from './settings.types';

export const FOCUS_READ: readonly Choice<FocusPreferences['read']>[] = [
  { value: 'section', label: 'This section' },
  { value: 'pages', label: 'Pages' },
  { value: 'end', label: 'To the end' },
];

export const FOCUS_MINUTES: readonly Choice<FocusPreferences['minutes']>[] = [
  { value: '15', label: '15 min' },
  { value: '25', label: '25 min' },
  { value: '45', label: '45 min' },
  { value: 'none', label: 'No limit' },
];
