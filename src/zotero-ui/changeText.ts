import { editSchema, type Fields } from '@dopamindlabs/writer-pdf/library';
import type { Operation } from '@dopamindlabs/writer-pdf/zotero';
import { kindOf, labelOf } from './fieldLabels.js';
import { plainNote } from './noteHtml.js';
import { fullNames } from './creatorNames.js';

const EDITABLE_FIELDS = editSchema.keyof().options;

const COLOUR_NAMES: Partial<Record<string, string>> = {
  '#ffd400': 'Yellow',
  '#ff6666': 'Red',
  '#5fb236': 'Green',
  '#2ea8e5': 'Blue',
  '#a28ae5': 'Purple',
  '#e56eee': 'Magenta',
  '#f19837': 'Orange',
  '#aaaaaa': 'Grey',
};

const FORMATTERS: Partial<Record<keyof Fields, (item: Fields) => string>> = {
  creators: ({ creators }) => fullNames(creators),
  tags: ({ tags = [] }) => tags.map(({ tag }) => tag).join(', '),
  collections: ({ collections = [] }) => `${String(collections.length)} chosen`,
  note: ({ note = '' }) => plainNote(note),
  annotationColor: ({ annotationColor = '' }) =>
    COLOUR_NAMES[annotationColor.toLowerCase()] ?? 'Another colour',
};

const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

const fieldText = (item: Fields, key: keyof Fields): string => {
  const format = FORMATTERS[key];
  if (format) return format(item);
  const value = item[key];
  return typeof value === 'string' ? value : '';
};

const changedFields = ({ base, patch }: Operation): readonly (keyof Fields)[] => {
  const changed = EDITABLE_FIELDS.filter((key) => key in patch && labelOf(key));
  if (changed.length) return changed;
  return base.itemType === 'note' ? ['note'] : ['annotationText', 'annotationComment'];
};

export interface Version {
  readonly label: string;
  readonly value: string;
}

const versionOf = (op: Operation, item: Fields): Version[] =>
  changedFields(op)
    .map((key) => ({ label: labelOf(key) ?? '', value: fieldText(item, key) }))
    .filter(({ value }) => value);

export const localVersion = (op: Operation) =>
  op.action === 'delete' ? [] : versionOf(op, { ...op.base, ...op.patch });

export const zoteroVersion = (op: Operation) => (op.conflict ? versionOf(op, op.conflict) : []);

const singleFieldLabel = (op: Operation) => {
  const fields = changedFields(op);
  return kindOf(op.base) === 'reference' && fields.length === 1 ? labelOf(fields[0]) : undefined;
};

export const changeName = (op: Operation) => {
  const kind = kindOf(op.base);
  if (op.action === 'create') return `New ${kind}`;
  if (op.action === 'delete') return `${capitalise(kind)} deleted`;
  return `${singleFieldLabel(op) ?? capitalise(kind)} changed`;
};

export const conflictQuestion = (op: Operation) => {
  const kind = kindOf(op.base);
  if (!op.conflict) return `This ${kind} is gone from Zotero`;
  return `Which ${(singleFieldLabel(op) ?? kind).toLowerCase()} is right?`;
};
