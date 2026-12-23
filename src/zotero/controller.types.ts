import type { Paper } from '@dopamindlabs/writer-pdf/library';
import type { Client } from './api.types.js';
import type { PaperStore } from './researchStore.types.js';

export interface ProfileStore extends PaperStore {
  readonly list: () => Promise<Paper[]>;
}
export interface ConnectionState {
  readonly client?: Client;
  readonly busy: boolean;
  readonly disconnecting?: boolean;
  readonly error?: string;
  readonly last?: number;
  readonly pending: number;
  readonly revision: number;
}
