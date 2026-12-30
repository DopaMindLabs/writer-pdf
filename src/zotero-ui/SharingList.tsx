import {
  BookOpenIcon,
  DeleteIcon,
  FileTextIcon,
  FolderIcon,
  HighlighterIcon,
  MonitorIcon,
  SquareLibraryIcon,
} from '@dopamindlabs/writer-ui';
import { Group } from './Group.js';
import { IconList, type IconListEntry } from './IconList.js';

const READS: readonly IconListEntry[] = [
  { icon: FileTextIcon, text: 'Your papers and their details' },
  { icon: FolderIcon, text: 'Collections and tags' },
  { icon: HighlighterIcon, text: 'Highlights and notes' },
  { icon: BookOpenIcon, text: 'A PDF, when you open it' },
];
const SHARES: readonly IconListEntry[] = [
  {
    icon: SquareLibraryIcon,
    text: 'Highlights, notes and details you edit on a Zotero paper change in Zotero too, everywhere that paper is used.',
  },
  { icon: MonitorIcon, text: 'Private notes stay in this app.' },
  { icon: DeleteIcon, text: 'Removing a paper here never removes it from Zotero.' },
];

export const SharingList = () => (
  <>
    <Group title="What this app reads">
      <IconList lines={READS} />
    </Group>
    <Group title="What it shares">
      <IconList lines={SHARES} />
    </Group>
  </>
);
