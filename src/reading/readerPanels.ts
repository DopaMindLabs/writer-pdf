import {
  ALargeSmallIcon,
  BookmarkIcon,
  EllipsisIcon,
  ExpandIcon,
  PanelRightIcon,
  SearchIcon,
  ShareIcon,
  ShrinkIcon,
  type IconSource,
} from '@dopamindlabs/writer-ui';

export type ReaderPanel = 'contents' | 'find' | 'highlights' | 'look' | 'export' | 'more';
export type ReaderAction = ReaderPanel | 'bookmark' | 'fullScreen';

export const isReaderPanel = (action: ReaderAction): action is ReaderPanel =>
  action !== 'bookmark' && action !== 'fullScreen';

export interface ReaderActionEntry {
  id: ReaderAction;
  name: string;
  icon: IconSource;
}

export const LEAVE_FULL_SCREEN: ReaderActionEntry = {
  id: 'fullScreen',
  name: 'Leave full screen',
  icon: ShrinkIcon,
};

/** The buttons at the top right. A line separates the two groups. */
export const READER_ACTIONS: readonly (readonly ReaderActionEntry[])[] = [
  [
    { id: 'find', name: 'Find in this PDF', icon: SearchIcon },
    { id: 'bookmark', name: 'Bookmark this page', icon: BookmarkIcon },
    { id: 'highlights', name: 'Highlights and notes', icon: PanelRightIcon },
    { id: 'look', name: 'Reading look', icon: ALargeSmallIcon },
  ],
  [
    { id: 'fullScreen', name: 'Full screen', icon: ExpandIcon },
    { id: 'export', name: 'Export', icon: ShareIcon },
    { id: 'more', name: 'More', icon: EllipsisIcon },
  ],
];
