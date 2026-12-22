import type { HighlightColour } from '@/ui/highlightColour';

export interface PageHighlight {
  id: string;
  page: number;
  colour: HighlightColour;
  text: string;
  note?: string;
}

export interface ContentsEntry {
  title: string;
  page: number;
  /** 0 for a chapter, 1 for a section inside it. */
  level: 0 | 1;
}

export interface FindResult {
  id: string;
  page: number;
  /** The words around the match. */
  text: string;
}

export type MarkingTool = 'select' | 'highlight' | 'underline' | 'note' | 'box' | 'pen' | 'eraser';
