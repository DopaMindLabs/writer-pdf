import type { Options } from '@/settings/preferences';
import type { Book, OpenBook } from '@/library';
import type { useView } from './useView';
import type { Marking } from '@/reading/useMarking';
import type { useFocus } from '@/reading/useFocus';

export interface Props extends Options {
  readonly active: boolean;
  readonly beside: React.ReactNode;
  readonly book: Book;
  readonly opened: OpenBook;
  readonly close: () => void;
}

type View = ReturnType<typeof useView>;

export interface Reading extends Props {
  readonly view: View;
  readonly tools: Marking;
  readonly focus: ReturnType<typeof useFocus>;
}
