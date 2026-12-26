import type { IconName } from '@dopamindlabs/writer-ui/icon';

export type ReaderPanel = 'contents' | 'find' | 'highlights' | 'look' | 'export' | 'more';
export type ReaderAction = ReaderPanel | 'bookmark' | 'fullScreen';

export const isReaderPanel = (action: ReaderAction): action is ReaderPanel =>
  action !== 'bookmark' && action !== 'fullScreen';

export interface ReaderActionEntry {
  id: ReaderAction;
  name: string;
  icon: IconName;
}

/** Takes the place of Full screen while the window fills the screen. */
export const LEAVE_FULL_SCREEN: ReaderActionEntry = {
  id: 'fullScreen',
  name: 'Leave full screen',
  icon: 'leaveFullScreen',
};

/** The buttons at the top right. A line separates the two groups. */
export const READER_ACTIONS: readonly (readonly ReaderActionEntry[])[] = [
  [
    { id: 'find', name: 'Find in this PDF', icon: 'search' },
    { id: 'bookmark', name: 'Bookmark this page', icon: 'bookmark' },
    { id: 'highlights', name: 'Highlights and notes', icon: 'panels' },
    { id: 'look', name: 'Reading look', icon: 'readingLook' },
  ],
  [
    { id: 'fullScreen', name: 'Full screen', icon: 'fullScreen' },
    { id: 'export', name: 'Export', icon: 'share' },
    { id: 'more', name: 'More', icon: 'more' },
  ],
];
