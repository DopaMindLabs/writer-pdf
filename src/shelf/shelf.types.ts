import type { ReactNode } from 'react';

export interface ShelfPdf {
  id: string;
  title: string;
  /** The first page, drawn to fill the cover. */
  picture: ReactNode;
  /** The page reached so far. 0 means not started. */
  page: number;
  pages: number;
  highlights: number;
}

export interface RemovedPdf extends ShelfPdf {
  daysLeft: number;
}

export type ReadyState = 'ready' | 'password' | 'duplicate';

export interface PdfToAdd {
  id: string;
  title: string;
  picture: ReactNode;
  pages: number;
  state: ReadyState;
}
