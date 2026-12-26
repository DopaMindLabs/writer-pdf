import type { Fields, Item } from '@dopamindlabs/writer-pdf/library';

/** The words people see for the details of a reference. */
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

const OTHER_LABELS: Partial<Record<keyof Fields, string>> = {
  creators: 'People',
  tags: 'Tags',
  collections: 'Collections',
  note: 'Note',
  annotationComment: 'Comment',
  annotationText: 'Words',
  annotationColor: 'Colour',
};

export const labelOf = (key: string) =>
  isTextField(key) ? FIELD_LABELS[key] : OTHER_LABELS[key as keyof Fields];

const KINDS: Record<string, string> = { note: 'note', annotation: 'highlight', attachment: 'file' };

/** "note" or "highlight" for the parts of a paper, "reference" for the paper itself. */
export const kindOf = ({ itemType }: Item) => KINDS[itemType] ?? 'reference';
