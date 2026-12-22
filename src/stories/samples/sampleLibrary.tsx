import type { LibraryCounts, LibrarySideActions } from '@/shelf/librarySide.types';
import type { PdfToAdd, RemovedPdf, ShelfPdf } from '@/shelf/shelf.types';
import { fn } from 'storybook/test';
import { SampleCover } from './SampleCover';

/** Titles, authors and quotes in these samples are invented. */
export const SAMPLE_PDFS: readonly ShelfPdf[] = [
  {
    id: 'dynamic',
    title: 'Dynamic systems theory',
    picture: <SampleCover kind="article" title={['Dynamic', 'systems theory']} />,
    page: 12,
    pages: 55,
    highlights: 9,
  },
  {
    id: 'reaching',
    title: 'Reaching in the dark',
    picture: <SampleCover kind="columns" title={['Reaching', 'in the dark']} />,
    page: 7,
    pages: 18,
    highlights: 11,
  },
  {
    id: 'lecture',
    title: 'Lecture 4, attractors',
    picture: <SampleCover kind="slides" title={['Attractors']} />,
    page: 42,
    pages: 42,
    highlights: 6,
  },
  {
    id: 'slopes',
    title: 'Walking on slopes',
    picture: <SampleCover kind="plain" title={['Walking', 'on slopes']} colour="navy" />,
    page: 0,
    pages: 312,
    highlights: 0,
  },
  {
    id: 'handbook',
    title: 'Module handbook',
    picture: <SampleCover kind="form" title={['Module', 'handbook']} />,
    page: 30,
    pages: 30,
    highlights: 0,
  },
  {
    id: 'seminar',
    title: 'Seminar notes, scanned',
    picture: <SampleCover kind="scan" title={[]} />,
    page: 0,
    pages: 9,
    highlights: 0,
  },
  {
    id: 'draft',
    title: 'Thesis draft 3',
    picture: <SampleCover kind="article" title={['Thesis', 'draft 3']} />,
    page: 0,
    pages: 88,
    highlights: 0,
  },
  {
    id: 'method',
    title: 'Notes on method',
    picture: <SampleCover kind="plain" title={['Notes', 'on method']} colour="green" />,
    page: 140,
    pages: 140,
    highlights: 9,
  },
];

export const SAMPLE_REMOVED: readonly RemovedPdf[] = [
  { ...SAMPLE_PDFS[7], daysLeft: 30 },
  { ...SAMPLE_PDFS[4], daysLeft: 30 },
  { ...SAMPLE_PDFS[1], daysLeft: 1 },
];

export const SAMPLE_FILES: readonly PdfToAdd[] = [
  {
    id: 'reader',
    title: 'Course reader',
    picture: <SampleCover kind="form" title={['Course', 'reader']} />,
    pages: 212,
    state: 'ready',
  },
  {
    id: 'ground',
    title: 'Uneven ground',
    picture: <SampleCover kind="columns" title={['Uneven', 'ground']} />,
    pages: 16,
    state: 'ready',
  },
  {
    id: 'exam',
    title: 'Exam papers',
    picture: <SampleCover kind="article" title={['Exam', 'papers']} />,
    pages: 24,
    state: 'password',
  },
  {
    id: 'dark',
    title: 'Reaching in the dark',
    picture: <SampleCover kind="columns" title={['Reaching', 'in the dark']} />,
    pages: 18,
    state: 'duplicate',
  },
];

export const SAMPLE_COUNTS: LibraryCounts = {
  all: 12,
  highlights: 64,
  reading: 3,
  toRead: 5,
  finished: 4,
  removed: 0,
};

export const NO_COUNTS: LibraryCounts = {
  all: 0,
  highlights: 0,
  reading: 0,
  toRead: 0,
  finished: 0,
  removed: 0,
};

export const SAMPLE_COLLECTIONS = [
  { id: 'thesis', name: 'Thesis reading', count: 5 },
  { id: 'lectures', name: 'Lectures', count: 3 },
  { id: 'methods', name: 'Methods', count: 4 },
];

export const SAMPLE_TAGS = [
  { id: 'attractors', name: 'attractors', count: 3 },
  { id: 'reaching-tag', name: 'reaching', count: 2 },
  { id: 'statistics', name: 'statistics', count: 2 },
];

export const sideActions = (): LibrarySideActions => ({
  onSelect: fn(),
  onSearch: fn(),
  onAdd: fn(),
  onNewCollection: fn(),
  onNewTag: fn(),
  onSettings: fn(),
});
