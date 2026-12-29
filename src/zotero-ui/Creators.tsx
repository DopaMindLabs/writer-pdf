import { Icon, PlusIcon } from '@dopamindlabs/writer-ui';
import { ActionButton } from './ActionButton.js';
import { PersonFields, type Creator } from './PersonFields.js';

interface Props {
  readonly items: Creator[];
  readonly change: (items: Creator[]) => void;
}

export const Creators = ({ items, change }: Props) => (
  <fieldset>
    <legend className="pb-1 text-caption text-ink-3">People</legend>
    {items.map((person, i) => (
      <PersonFields
        key={i}
        person={person}
        onChange={(next) => {
          change(items.map((entry, j) => (i === j ? next : entry)));
        }}
        onRemove={() => {
          change(items.filter((_, j) => i !== j));
        }}
      />
    ))}
    <ActionButton
      kind="bare"
      className="px-0"
      onClick={() => {
        change([...items, { creatorType: 'author', firstName: '', lastName: '' }]);
      }}
    >
      <Icon icon={PlusIcon} size={14} strokeWidth={1.5} />
      Add a person
    </ActionButton>
  </fieldset>
);
