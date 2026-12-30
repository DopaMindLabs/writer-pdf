import { useId } from 'react';
import { CloseIcon } from '@dopamindlabs/writer-ui';
import { Button } from '@/ui/Button';
import { ChipGroup } from '@/ui/ChipGroup';
import { IconButton } from '@/ui/IconButton';
import { SelectField } from '@/ui/SelectField';
import type { Choice } from '@/ui/ui.types';
import { AddFileRow } from './AddFileRow';
import { SHELVES, type Shelf } from './shelves';
import type { PdfToAdd } from './shelf.types';

export interface AddSeveralProps {
  files: readonly PdfToAdd[];
  collections: readonly Choice<string>[];
  collection: string;
  shelf: Shelf;
  onCollectionChange: (id: string) => void;
  onShelfChange: (shelf: Shelf) => void;
  onFix: (id: string) => void;
  onLeaveOut: (id: string) => void;
  onCancel: () => void;
  onAdd: () => void;
}

export const AddSeveral = (props: AddSeveralProps) => {
  const id = useId();
  const ready = props.files.filter((file) => file.state === 'ready').length;
  return (
    <div
      role="dialog"
      aria-labelledby={id}
      className="flex w-180 max-w-full flex-col border border-rule bg-paper shadow-popover"
    >
      <div className="flex items-center justify-between border-b border-rule py-3.5 pr-4 pl-5">
        <h2 id={id} className="title-window text-ink">
          Add PDFs
        </h2>
        <IconButton label="Close" icon={CloseIcon} onClick={props.onCancel} />
      </div>
      <ul className="px-5 pt-2">
        {props.files.map((file) => (
          <AddFileRow
            key={file.id}
            file={file}
            onFix={() => {
              props.onFix(file.id);
            }}
            onLeaveOut={() => {
              props.onLeaveOut(file.id);
            }}
          />
        ))}
      </ul>
      <div className="mx-5 flex flex-wrap gap-8 border-t border-rule pt-4.5 pb-5">
        <div>
          <p className="mb-1.5 text-caption text-ink-3">Collection</p>
          <SelectField
            label="Collection"
            choices={props.collections}
            value={props.collection}
            onChange={props.onCollectionChange}
          />
        </div>
        <div>
          <p className="mb-2 text-caption text-ink-3">Put them in</p>
          <ChipGroup
            label="Put them in"
            choices={SHELVES}
            value={props.shelf}
            onChange={props.onShelfChange}
          />
        </div>
      </div>
      <div className="flex justify-end gap-2.5 border-t border-rule px-5 py-3.5">
        <Button onClick={props.onCancel}>Cancel</Button>
        <Button kind="primary" disabled={ready === 0} onClick={props.onAdd}>
          {ready === 1 ? 'Add 1 PDF' : `Add ${String(ready)} PDFs`}
        </Button>
      </div>
    </div>
  );
};
