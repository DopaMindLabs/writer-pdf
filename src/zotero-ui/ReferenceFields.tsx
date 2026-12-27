import type { Item, Fields } from '@dopamindlabs/writer-pdf/library';
import { Field } from './Field.js';
import { FIELD_LABELS, isTextField, type TextField } from './fieldLabels.js';

const ALWAYS: readonly TextField[] = ['title', 'date', 'url', 'DOI'];
const SHORT: readonly TextField[] = ['date', 'volume', 'issue', 'pages', 'edition', 'language'];
const MULTILINE: readonly TextField[] = ['abstractNote', 'extra'];

const editableFields = (item: Item) =>
  Object.keys(FIELD_LABELS)
    .filter(isTextField)
    .filter((key) => key in item || ALWAYS.includes(key));

interface Props {
  readonly item: Item;
  readonly patch: Fields;
  readonly set: (fields: Fields) => void;
}

export const ReferenceFields = ({ item, patch, set }: Props) => (
  <div className="flex flex-wrap gap-x-4 gap-y-3">
    {editableFields(item).map((key) => (
      <Field
        key={key}
        label={FIELD_LABELS[key]}
        multiline={MULTILINE.includes(key)}
        className={SHORT.includes(key) ? 'min-w-20 flex-1' : 'w-full'}
        value={patch[key] ?? item[key] ?? ''}
        onChange={(value) => {
          set({ ...patch, [key]: value });
        }}
      />
    ))}
  </div>
);
