import type { LibraryState } from '@/useLibrary';
import type { Preferences } from '@/settings/preferences';
import type { useReview } from './useReview';

export interface Props {
  readonly state: LibraryState;
  readonly current: string;
  readonly prefs: Preferences;
}

export type Review = ReturnType<typeof useReview>;
