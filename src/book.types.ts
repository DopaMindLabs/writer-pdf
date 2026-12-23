import type { Paper } from '@dopamindlabs/writer-pdf/library';
import type { Inspection } from '@dopamindlabs/writer-pdf/inspection';
import type { Shelf } from '@/shelf/shelves';

export interface Book {
  readonly paper: Paper;
  readonly page: number;
  readonly last: number;
  readonly shelf: Shelf;
  readonly tags: string[];
  readonly collection: string;
  readonly bookmarks: number[];
  readonly hash?: string;
  readonly scan?: Inspection;
  readonly privateNote: string;
}
export interface OpenBook {
  readonly id: string;
  readonly file: Blob;
  readonly password?: string;
  readonly scan: Inspection;
}
