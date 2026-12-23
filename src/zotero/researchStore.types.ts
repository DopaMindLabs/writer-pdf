import type { Paper } from '@dopamindlabs/writer-pdf/library';

export interface PaperStore {
  read: (id: string) => Promise<Paper | undefined>;
  write: (paper: Paper, expected: Paper) => Promise<void>;
}
