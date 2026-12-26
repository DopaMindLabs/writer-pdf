import type { Item } from '@dopamindlabs/writer-pdf/library';
import { Action } from './Action.js';
import { Field } from './Field.js';
import { Group } from './Group.js';
import { Row } from './Row.js';

interface Props {
  readonly parent?: Item;
  readonly title: string;
  readonly onTitle: (title: string) => void;
  /** Leave out when the paper can't change any more. */
  readonly onPick?: () => void;
}

/** Which paper in Zotero the file belongs to: one that is there, or a new one. */
export const ParentChoice = ({ parent, title, onTitle, onPick }: Props) => (
  <Group title="Belongs to">
    {parent ? (
      <Row label={parent.title ?? 'Untitled'} note="Already in Zotero">
        {onPick && <Action onClick={onPick}>Change</Action>}
      </Row>
    ) : (
      <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
        <Field
          label="Title of the new reference"
          className="min-w-48 flex-1"
          value={title}
          onChange={onTitle}
        />
        {onPick && <Action onClick={onPick}>Another paper in Zotero</Action>}
      </div>
    )}
  </Group>
);
