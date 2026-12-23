import type { ResearchController } from '@dopamindlabs/writer-pdf/zotero';

export interface Props {
  readonly controller: Pick<ResearchController, 'status' | 'subscribe' | 'connect' | 'disconnect' | 'sync'>;
  readonly endpoint: string;
}
