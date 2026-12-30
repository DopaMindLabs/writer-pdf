import type { Item } from '@dopamindlabs/writer-pdf/library';
import type { Props } from './browser.types.js';
import { ActionButton } from './ActionButton.js';
import { InLibraryBadge } from './InLibraryBadge.js';
import { isLinked, isPdf } from './linkedItems.js';

interface EntryActionProps {
  readonly entry: Item;
  readonly props: Props;
  readonly busy: boolean;
  readonly onAdd: (item: Item) => void;
  readonly onFiles: () => void;
}

export const EntryAction = ({ entry, props, busy, onAdd, onFiles }: EntryActionProps) => {
  const { onParent } = props;
  if (onParent)
    return (
      <ActionButton
        onClick={() => {
          onParent(entry);
        }}
      >
        Choose
      </ActionButton>
    );
  if (!isPdf(entry))
    return (
      <ActionButton disabled={busy} onClick={onFiles}>
        Choose PDF
      </ActionButton>
    );
  if (isLinked(entry, props)) return <InLibraryBadge />;
  return (
    <ActionButton
      disabled={busy}
      onClick={() => {
        onAdd(entry);
      }}
    >
      Add
    </ActionButton>
  );
};
