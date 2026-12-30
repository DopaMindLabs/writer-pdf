import type { Item } from '@dopamindlabs/writer-pdf/library';
import { ActionButton } from './ActionButton.js';
import { Field } from './Field.js';
import { Group } from './Group.js';
import { Row } from './Row.js';

interface Props {
  readonly parent?: Item;
  readonly title: string;
  readonly onTitle: (title: string) => void;
  readonly onPick?: () => void;
}

export const ParentChoice = ({ parent, title, onTitle, onPick }: Props) => (
  <Group title="Belongs to">
    {parent ? (
      <Row label={parent.title ?? 'Untitled'} note="Already in Zotero">
        {onPick && <ActionButton onClick={onPick}>Change</ActionButton>}
      </Row>
    ) : (
      <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
        <Field
          label="Title of the new reference"
          className="min-w-48 flex-1"
          value={title}
          onChange={onTitle}
        />
        {onPick && <ActionButton onClick={onPick}>Another paper in Zotero</ActionButton>}
      </div>
    )}
  </Group>
);
