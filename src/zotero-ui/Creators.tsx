import { Icon } from '@dopamindlabs/writer-ui/icon';
import { Action } from './Action.js';
import { Person, type Creator } from './Person.js';

interface Props {
  readonly items: Creator[];
  readonly change: (items: Creator[]) => void;
}

export const Creators = ({ items, change }: Props) => (
  <fieldset>
    <legend className="pb-1 text-caption text-ink-3">People</legend>
    {items.map((person, i) => (
      <Person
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
    <Action
      kind="bare"
      className="px-0"
      onClick={() => {
        change([...items, { creatorType: 'author', firstName: '', lastName: '' }]);
      }}
    >
      <Icon icon="add" size={14} strokeWidth={1.5} />
      Add a person
    </Action>
  </fieldset>
);
