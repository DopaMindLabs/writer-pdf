import { IconButton } from '@/ui/IconButton';

export interface LibraryToolsProps {
  onSort: () => void;
  onShowList: () => void;
  onSelectSeveral: () => void;
}

export const LibraryTools = ({ onSort, onShowList, onSelectSeveral }: LibraryToolsProps) => (
  <>
    <IconButton label="Sort" icon="sortOrder" onClick={onSort} />
    <IconButton label="Show as a list" icon="listView" onClick={onShowList} />
    <IconButton label="Select several" icon="selectSeveral" onClick={onSelectSeveral} />
  </>
);
