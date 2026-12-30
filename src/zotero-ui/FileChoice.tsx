import type { Item } from '@dopamindlabs/writer-pdf/library';
import { ActionButton } from './ActionButton.js';
import { InLibraryBadge } from './InLibraryBadge.js';

interface Props {
  readonly choices: readonly { item: Item; name: string; added: boolean }[];
  readonly onAdd: (item: Item) => void;
}

export const FileChoice = ({ choices, onAdd }: Props) => (
  <ul className="mt-2 w-full border-l border-rule pl-4">
    {choices.map(({ item, name, added }) => (
      <li key={item.key} className="flex min-h-11 items-center justify-between gap-4">
        <span className="min-w-0 truncate text-control text-ink">{name}</span>
        {added ? (
          <InLibraryBadge />
        ) : (
          <ActionButton
            aria-label={`Add ${name}`}
            onClick={() => {
              onAdd(item);
            }}
          >
            Add
          </ActionButton>
        )}
      </li>
    ))}
  </ul>
);
