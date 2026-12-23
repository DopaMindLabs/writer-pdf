import type { Paper } from '@dopamindlabs/writer-pdf/library';

export interface PaperStore {
  readonly read: (id: string) => Promise<Paper | undefined>;
  readonly write: (paper: Paper, expected: Paper) => Promise<void>;
}
