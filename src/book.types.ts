import type { Paper } from '@dopamindlabs/writer-pdf/library';
import type { Inspection } from '@dopamindlabs/writer-pdf/inspection';
import type { Shelf } from '@/shelf/shelves';

export interface Book {
  paper: Paper;
  page: number;
  last: number;
  shelf: Shelf;
  tags: string[];
  collection: string;
  bookmarks: number[];
  hash?: string;
  scan?: Inspection;
  privateNote: string;
}
export interface OpenBook {
  id: string;
  file: Blob;
  password?: string;
  scan: Inspection;
}
