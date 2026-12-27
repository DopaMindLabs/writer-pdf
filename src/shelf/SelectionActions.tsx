import { Button } from '@/ui/Button';
import { IconButton } from '@/ui/IconButton';
import { ToolbarDivider } from '@/ui/ToolbarDivider';

export interface SelectionActionsProps {
  /** How many are chosen. With none, only Select all and Done work. */
  count: number;
  onSelectAll: () => void;
  onMove: () => void;
  onTag: () => void;
  onExport: () => void;
  onRemove: () => void;
  onDone: () => void;
}

export const SelectionActions = (props: SelectionActionsProps) => {
  const none = props.count === 0;
  return (
    <>
      <IconButton label="Select all" icon="selectAll" onClick={props.onSelectAll} />
      <ToolbarDivider />
      <IconButton
        label="Move to a collection"
        icon="collection"
        disabled={none}
        onClick={props.onMove}
      />
      <IconButton label="Tags" icon="tag" disabled={none} onClick={props.onTag} />
      <IconButton label="Export highlights" icon="share" disabled={none} onClick={props.onExport} />
      <IconButton label="Remove" icon="delete" disabled={none} onClick={props.onRemove} />
      <Button className="ml-3" onClick={props.onDone}>
        Done
      </Button>
    </>
  );
};
