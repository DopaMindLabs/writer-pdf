import type { LibraryState } from '@/useLibrary';
import type { Preferences } from '@/settings/preferences';
import type { Book } from '@/library';

export interface Props {
  readonly state: LibraryState;
  readonly prefs: Preferences;
  readonly settings: () => void;
}

export interface GridProps extends Props {
  readonly list: Book[];
  readonly remove: (list: Book[]) => void;
  readonly multiple: boolean;
  readonly end: () => void;
  readonly rows: boolean;
  readonly highlights: boolean;
}

export interface CellProps {
  readonly b: Book;
  readonly state: LibraryState;
  readonly menu: string;
  readonly toggle: (id: string) => void;
  readonly multiple: boolean;
  readonly selected: string[];
  readonly select: (ids: string[]) => void;
  readonly rows: boolean;
  readonly highlights: boolean;
  readonly open: (b: Book) => void;
  readonly action: (b: Book, id: string) => void;
}
