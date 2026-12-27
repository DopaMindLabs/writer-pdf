import type { Fields, Item } from '@dopamindlabs/writer-pdf/library';

export const FIELD_LABELS = {
  title: 'Title',
  date: 'Date',
  publicationTitle: 'Journal',
  volume: 'Volume',
  issue: 'Issue',
  pages: 'Pages',
  publisher: 'Publisher',
  place: 'Place',
  edition: 'Edition',
  DOI: 'DOI',
  ISBN: 'ISBN',
  url: 'Web address',
  language: 'Language',
  abstractNote: 'Abstract',
  extra: 'Extra',
} as const;

export type TextField = keyof typeof FIELD_LABELS;

export const isTextField = (key: string): key is TextField => key in FIELD_LABELS;

const LABELS: Partial<Record<keyof Fields, string>> = {
  ...FIELD_LABELS,
  creators: 'People',
  tags: 'Tags',
  collections: 'Collections',
  note: 'Note',
  annotationComment: 'Comment',
  annotationText: 'Words',
  annotationColor: 'Colour',
};

export const labelOf = (key: keyof Fields) => LABELS[key];

const KINDS: Partial<Record<string, string>> = {
  note: 'note',
  annotation: 'highlight',
  attachment: 'file',
};

export const kindOf = ({ itemType }: Item) => KINDS[itemType] ?? 'reference';
