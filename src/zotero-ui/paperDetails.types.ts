import type { Research, ResearchController } from '@dopamindlabs/writer-pdf/zotero';
import type { Paper } from '@dopamindlabs/writer-pdf/library';

export type Change = (update: (state: Research) => Research) => void;

export interface Props {
  readonly controller: Pick<ResearchController, 'status' | 'subscribe' | 'readQueue' | 'change'>;
  readonly paper: Paper;
  readonly download?: () => Promise<void>;
}
