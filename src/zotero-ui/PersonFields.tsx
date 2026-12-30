import type { Item } from '@dopamindlabs/writer-pdf/library';
import { IconButton, MinusIcon } from '@dopamindlabs/writer-ui';
import { Select } from '@dopamindlabs/writer-ui/Select';
import { TextField } from '@dopamindlabs/writer-ui/TextField';

export type Creator = NonNullable<Item['creators']>[number];

const CREATOR_TYPES = ['author', 'editor', 'translator', 'contributor'];

// Zotero names its types in camel case, such as seriesEditor.
const creatorTypeLabel = (type: string) => {
  const words = type.replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`);
  return words.charAt(0).toUpperCase() + words.slice(1);
};

const NAME_LABELS = { firstName: 'First name', lastName: 'Last name', name: 'Name' } as const;

interface Props {
  readonly person: Creator;
  readonly onChange: (person: Creator) => void;
  readonly onRemove: () => void;
}

export const PersonFields = ({ person, onChange, onRemove }: Props) => {
  const types = CREATOR_TYPES.includes(person.creatorType)
    ? CREATOR_TYPES
    : [...CREATOR_TYPES, person.creatorType];
  const parts =
    person.name === undefined ? (['firstName', 'lastName'] as const) : (['name'] as const);
  return (
    <div className="flex items-center gap-2 py-0.5">
      <Select
        aria-label="Kind of person"
        value={person.creatorType}
        options={types.map((value) => ({ value, label: creatorTypeLabel(value) }))}
        className="h-8 w-26 shrink-0 pointer-coarse:h-11 [&_select]:cursor-pointer [&_select]:text-control"
        onChange={(event) => {
          onChange({ ...person, creatorType: event.target.value });
        }}
      />
      {parts.map((part) => (
        <TextField
          key={part}
          aria-label={NAME_LABELS[part]}
          placeholder={NAME_LABELS[part]}
          value={person[part] ?? ''}
          className="h-8 min-w-0 flex-1 placeholder:text-ink-3 pointer-coarse:h-11"
          onChange={(event) => {
            onChange({ ...person, [part]: event.target.value });
          }}
        />
      ))}
      <IconButton icon={MinusIcon} label="Remove this person" onClick={onRemove} />
    </div>
  );
};
