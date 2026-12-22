import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  NO_COUNTS,
  SAMPLE_COLLECTIONS,
  SAMPLE_COUNTS,
  SAMPLE_TAGS,
  sideActions,
} from '@/stories/samples/sampleLibrary';
import { LibrarySide } from './LibrarySide';

const meta = {
  title: 'Library/Side list',
  component: LibrarySide,
  args: {
    current: 'all',
    query: '',
    counts: SAMPLE_COUNTS,
    collections: SAMPLE_COLLECTIONS,
    tags: SAMPLE_TAGS,
    actions: sideActions(),
  },
  decorators: [
    (Story) => (
      <div className="flex h-180">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof LibrarySide>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {};
export const SomethingRemoved: Story = { args: { counts: { ...SAMPLE_COUNTS, removed: 3 } } };
export const FirstOpen: Story = { args: { counts: NO_COUNTS, collections: [], tags: [] } };
