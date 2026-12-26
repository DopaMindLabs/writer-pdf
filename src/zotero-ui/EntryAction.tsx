import type { Item } from '@dopamindlabs/writer-pdf/library';
import type { Props } from './browser.types.js';
import { Action } from './Action.js';
import { InLibrary } from './InLibrary.js';
import { isLinked, isPdf } from './linked.js';

interface EntryActionProps {
  readonly entry: Item;
  readonly props: Props;
  readonly busy: boolean;
  readonly onAdd: (item: Item) => void;
  readonly onFiles: () => void;
}

/** The button at the end of a row: pick the paper, add its file, or choose which file. */
export const EntryAction = ({ entry, props, busy, onAdd, onFiles }: EntryActionProps) => {
  const { onParent } = props;
  if (onParent)
    return (
      <Action
        onClick={() => {
          onParent(entry);
        }}
      >
        Choose
      </Action>
    );
  if (!isPdf(entry))
    return (
      <Action disabled={busy} onClick={onFiles}>
        Choose PDF
      </Action>
    );
  if (isLinked(entry, props)) return <InLibrary />;
  return (
    <Action
      disabled={busy}
      onClick={() => {
        onAdd(entry);
      }}
    >
      Add
    </Action>
  );
};
