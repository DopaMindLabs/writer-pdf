import type { Options } from '@/settings/preferences';
import type { Book } from '@/library';

export interface Props extends Options {
  readonly books: Book[];
  readonly back: () => void;
}
