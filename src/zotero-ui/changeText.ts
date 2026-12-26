import type { Fields } from '@dopamindlabs/writer-pdf/library';
import type { Operation } from '@dopamindlabs/writer-pdf/zotero';
import { kindOf, labelOf } from './fieldLabels.js';
import { plain } from './noteHtml.js';
import { fullNames } from './people.js';

const sentence = (words: string) => words.charAt(0).toUpperCase() + words.slice(1);

/** The eight colours Zotero offers for highlights. */
const COLOURS: Record<string, string> = {
  '#ffd400': 'Yellow',
  '#ff6666': 'Red',
  '#5fb236': 'Green',
  '#2ea8e5': 'Blue',
  '#a28ae5': 'Purple',
  '#e56eee': 'Magenta',
  '#f19837': 'Orange',
  '#aaaaaa': 'Grey',
};

/** Details that Zotero keeps in its own form, as people read them. */
const READERS: Record<string, ((item: Fields) => string) | undefined> = {
  creators: ({ creators }) => fullNames(creators),
  tags: ({ tags = [] }) => tags.map(({ tag }) => tag).join(', '),
  collections: ({ collections = [] }) => `${String(collections.length)} chosen`,
  note: ({ note = '' }) => plain(note),
  annotationColor: ({ annotationColor = '' }) =>
    COLOURS[annotationColor.toLowerCase()] ?? 'Another colour',
};

const valueOf = (item: Fields, key: string): string => {
  const read = READERS[key];
  if (read) return read(item);
  const value = item[key as keyof Fields];
  return typeof value === 'string' ? value : '';
};

const changedKeys = ({ base, patch }: Operation) => {
  const changed = Object.keys(patch).filter((key) => labelOf(key));
  if (changed.length) return changed;
  return base.itemType === 'note' ? ['note'] : ['annotationText', 'annotationComment'];
};

export interface Version {
  readonly label: string;
  readonly value: string;
}

const versionOf = (op: Operation, item: Fields): Version[] =>
  changedKeys(op)
    .map((key) => ({ label: labelOf(key) ?? '', value: valueOf(item, key) }))
    .filter(({ value }) => value);

export const mine = (op: Operation) =>
  op.action === 'delete' ? [] : versionOf(op, { ...op.base, ...op.patch });

export const theirs = (op: Operation) => (op.conflict ? versionOf(op, op.conflict) : []);

/** What a change that hasn't been sent does: "Title changed", "New note", "Highlight deleted". */
export const changeName = (op: Operation) => {
  const kind = kindOf(op.base);
  if (op.action === 'create') return `New ${kind}`;
  if (op.action === 'delete') return `${sentence(kind)} deleted`;
  const [key, ...rest] = changedKeys(op);
  return kind === 'reference' && key && !rest.length
    ? `${labelOf(key) ?? ''} changed`
    : `${sentence(kind)} changed`;
};

export const question = (op: Operation) => {
  const kind = kindOf(op.base);
  if (!op.conflict) return `This ${kind} is gone from Zotero`;
  const [key, ...rest] = changedKeys(op);
  return kind === 'reference' && key && !rest.length
    ? `Which ${(labelOf(key) ?? '').toLowerCase()} is right?`
    : `Which ${kind} is right?`;
};
