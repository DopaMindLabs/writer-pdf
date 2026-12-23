import type { Options } from '@/settings/preferences';
import type { Book, OpenBook } from '@/library';

export interface Props extends Options {
  readonly books: Book[];
  readonly first: OpenBook;
  readonly close: () => void;
}
