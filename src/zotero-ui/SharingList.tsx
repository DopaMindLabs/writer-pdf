import { Group } from './Group.js';
import { IconList, type IconListEntry } from './IconList.js';

const READS: readonly IconListEntry[] = [
  { icon: 'uploadDocument', text: 'Your papers and their details' },
  { icon: 'collection', text: 'Collections and tags' },
  { icon: 'highlight', text: 'Highlights and notes' },
  { icon: 'read', text: 'A PDF, when you open it' },
];
const SHARES: readonly IconListEntry[] = [
  {
    icon: 'zotero',
    text: 'Highlights, notes and details you edit on a Zotero paper change in Zotero too, everywhere that paper is used.',
  },
  { icon: 'thisComputer', text: 'Private notes stay in this app.' },
  { icon: 'delete', text: 'Removing a paper here never removes it from Zotero.' },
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
