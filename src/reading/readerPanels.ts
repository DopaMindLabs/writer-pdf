import {
  ALargeSmall,
  Bookmark,
  Ellipsis,
  Expand,
  PanelRight,
  Search,
  Share,
  type LucideIcon,
} from 'lucide-react';

export type ReaderPanel = 'contents' | 'find' | 'highlights' | 'look' | 'export' | 'more';
export type ReaderAction = ReaderPanel | 'bookmark' | 'fullScreen';

export const isReaderPanel = (action: ReaderAction): action is ReaderPanel =>
  action !== 'bookmark' && action !== 'fullScreen';

export interface ReaderActionEntry {
  id: ReaderAction;
  name: string;
  icon: LucideIcon;
}

/** The buttons at the top right. A line separates the two groups. */
export const READER_ACTIONS: readonly (readonly ReaderActionEntry[])[] = [
  [
    { id: 'find', name: 'Find in this PDF', icon: Search },
    { id: 'bookmark', name: 'Bookmark this page', icon: Bookmark },
    { id: 'highlights', name: 'Highlights and notes', icon: PanelRight },
    { id: 'look', name: 'Reading look', icon: ALargeSmall },
  ],
  [
    { id: 'fullScreen', name: 'Full screen', icon: Expand },
    { id: 'export', name: 'Export', icon: Share },
    { id: 'more', name: 'More', icon: Ellipsis },
  ],
];
