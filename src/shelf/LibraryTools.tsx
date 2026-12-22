import { ArrowUpDown, CircleCheck, List } from 'lucide-react';
import { IconButton } from '@/ui/IconButton';

export interface LibraryToolsProps {
  onSort: () => void;
  onShowList: () => void;
  onSelectSeveral: () => void;
}

export const LibraryTools = ({ onSort, onShowList, onSelectSeveral }: LibraryToolsProps) => (
  <>
    <IconButton label="Sort" icon={ArrowUpDown} onClick={onSort} />
    <IconButton label="Show as a list" icon={List} onClick={onShowList} />
    <IconButton label="Select several" icon={CircleCheck} onClick={onSelectSeveral} />
  </>
);
