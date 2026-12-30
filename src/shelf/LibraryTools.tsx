import { ArrowUpDownIcon, CircleCheckIcon, ListIcon } from '@dopamindlabs/writer-ui';
import { IconButton } from '@/ui/IconButton';

export interface LibraryToolsProps {
  onSort: () => void;
  onShowList: () => void;
  onSelectSeveral: () => void;
}

export const LibraryTools = ({ onSort, onShowList, onSelectSeveral }: LibraryToolsProps) => (
  <>
    <IconButton label="Sort" icon={ArrowUpDownIcon} onClick={onSort} />
    <IconButton label="Show as a list" icon={ListIcon} onClick={onShowList} />
    <IconButton label="Select several" icon={CircleCheckIcon} onClick={onSelectSeveral} />
  </>
);
