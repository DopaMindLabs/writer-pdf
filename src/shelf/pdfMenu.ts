import type { MenuItem } from '@/ui/MenuList';

export const PDF_MENU: readonly (readonly MenuItem[])[] = [
  [
    { id: 'open', icon: 'read', label: 'Open' },
    { id: 'edit', icon: 'write', label: 'Edit details' },
    { id: 'tags', icon: 'tag', label: 'Tags' },
    { id: 'move', icon: 'collection', label: 'Move to a collection' },
    { id: 'export', icon: 'share', label: 'Export highlights' },
  ],
  [{ id: 'remove', icon: 'delete', label: 'Remove' }],
];
