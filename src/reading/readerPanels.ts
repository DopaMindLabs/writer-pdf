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

export type ReaderAction =
  'contents' | 'find' | 'bookmark' | 'highlights' | 'look' | 'fullScreen' | 'export' | 'more';

const PANELS = ['contents', 'find', 'highlights', 'look', 'more'] as const;
export type ReaderPanel = (typeof PANELS)[number];

export const isReaderPanel = (action: ReaderAction): action is ReaderPanel =>
  PANELS.some((panel) => panel === action);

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
