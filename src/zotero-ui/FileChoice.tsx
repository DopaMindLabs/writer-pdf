import type { Item } from '@dopamindlabs/writer-pdf/library';
import { Action } from './Action.js';
import { InLibrary } from './InLibrary.js';

interface Props {
  /** The files to pick from. The last one is the reference without a file. */
  readonly choices: readonly { item: Item; name: string; added: boolean }[];
  readonly onAdd: (item: Item) => void;
}

export const FileChoice = ({ choices, onAdd }: Props) => (
  <ul className="mt-2 w-full border-l border-rule pl-4">
    {choices.map(({ item, name, added }) => (
      <li key={item.key} className="flex min-h-11 items-center justify-between gap-4">
        <span className="min-w-0 truncate text-control text-ink">{name}</span>
        {added ? (
          <InLibrary />
        ) : (
          <Action
            aria-label={`Add ${name}`}
            onClick={() => {
              onAdd(item);
            }}
          >
            Add
          </Action>
        )}
      </li>
    ))}
  </ul>
);
