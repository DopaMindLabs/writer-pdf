import type { Client } from '@dopamindlabs/writer-pdf/zotero';
import type { Paper, Item } from '@dopamindlabs/writer-pdf/library';

export interface Props {
  readonly client: Client;
  readonly scope: string;
  readonly onLink: (paper: Paper) => Promise<void>;
  readonly papers: Paper[];
  readonly onParent?: (item: Item) => void;
}
