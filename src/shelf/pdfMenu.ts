import { BookOpen, Folder, Pencil, Share, Tag, Trash2 } from 'lucide-react';
import type { MenuItem } from '@/ui/MenuList';

export const PDF_MENU: readonly (readonly MenuItem[])[] = [
  [
    { id: 'open', icon: BookOpen, label: 'Open' },
    { id: 'edit', icon: Pencil, label: 'Edit details' },
    { id: 'tags', icon: Tag, label: 'Tags' },
    { id: 'move', icon: Folder, label: 'Move to a collection' },
    { id: 'export', icon: Share, label: 'Export highlights' },
  ],
  [{ id: 'remove', icon: Trash2, label: 'Remove' }],
];
