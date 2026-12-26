import type { Client } from '@dopamindlabs/writer-pdf/zotero';
import type { Item, Paper } from '@dopamindlabs/writer-pdf/library';

export interface AddPdfProps {
  readonly file: File;
  readonly client: Client;
  readonly scope: string;
  readonly papers: Paper[];
  readonly parent?: Item;
  readonly onLink: (paper: Paper) => Promise<void>;
  readonly onLocal?: () => Promise<void>;
  readonly cancel: () => void;
}
