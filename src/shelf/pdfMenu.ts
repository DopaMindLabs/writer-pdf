import {
  BookOpenIcon,
  DeleteIcon,
  FolderIcon,
  PencilIcon,
  ShareIcon,
  TagIcon,
} from '@dopamindlabs/writer-ui';
import type { MenuItem } from '@/ui/MenuList';

export const PDF_MENU: readonly (readonly MenuItem[])[] = [
  [
    { id: 'open', icon: BookOpenIcon, label: 'Open' },
    { id: 'edit', icon: PencilIcon, label: 'Edit details' },
    { id: 'tags', icon: TagIcon, label: 'Tags' },
    { id: 'move', icon: FolderIcon, label: 'Move to a collection' },
    { id: 'export', icon: ShareIcon, label: 'Export highlights' },
  ],
  [{ id: 'remove', icon: DeleteIcon, label: 'Remove' }],
];
