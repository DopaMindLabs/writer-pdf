import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { ReferenceForm } from '@dopamindlabs/writer-pdf/zotero-ui';
import { sampleClient } from './zoteroLibrary';

const meta = {
  title: 'Shared with Writer/Zotero reference',
  component: ReferenceForm,
  args: {
    save: fn(),
    client: sampleClient(),
    item: {
      itemType: 'journalArticle',
      key: 'REACHING',
      version: 1,
      title: 'Reaching in the dark',
      date: '14 March 2019',
      publicationTitle: 'Invented Journal of Movement',
      volume: '41',
      issue: '2',
      pages: '118 to 135',
      publisher: 'Sample Press',
      DOI: '10.0000/example.2019.118',
      url: 'https://example.org/reaching',
      creators: [
        { creatorType: 'author', firstName: 'Ngozi', lastName: 'Okoro' },
        { creatorType: 'author', firstName: 'Lena', lastName: 'Varga' },
        { creatorType: 'editor', firstName: 'Paul', lastName: 'Tamm' },
      ],
      tags: [{ tag: 'reaching' }, { tag: 'vision' }],
      collections: ['THESIS22'],
    },
  },
  argTypes: { client: { control: false }, item: { control: false } },
  decorators: [
    (Story) => (
      <div className="w-120 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ReferenceForm>;

export default meta;
type Story = StoryObj<typeof meta>;
export const InZotero: Story = {};
export const OnlyHere: Story = { args: { client: undefined } };
