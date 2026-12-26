import { Group } from './Group.js';
import { IconLines, type IconLine } from './IconLines.js';

const READS: readonly IconLine[] = [
  { icon: 'uploadDocument', text: 'Your papers and their details' },
  { icon: 'collection', text: 'Collections and tags' },
  { icon: 'highlight', text: 'Highlights and notes' },
  { icon: 'read', text: 'A PDF, when you open it' },
];
const SHARES: readonly IconLine[] = [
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
      <IconLines lines={READS} />
    </Group>
    <Group title="What it shares">
      <IconLines lines={SHARES} />
    </Group>
  </>
);
