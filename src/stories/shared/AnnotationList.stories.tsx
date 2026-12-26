import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SAMPLE_ANNOTATIONS } from '@/stories/samples/sampleAnnotations';
import { AnnotationList, borderRecipe } from '@dopamindlabs/writer-pdf/annotations';
import { HIGHLIGHT_COLOURS } from '@/ui/highlightColour';

const meta = {
  title: 'Shared with Writer/Highlight list',
  component: AnnotationList,
  args: {
    annotations: SAMPLE_ANNOTATIONS,
    colorBorderClassName: (id) => borderRecipe({ color: HIGHLIGHT_COLOURS.find((c) => c === id) }),
    formatGroupLabel: (page) => `Page ${page}`,
    formatTimestamp: () => '22 Dec, 14:05',
    onActivate: fn(),
  },
  decorators: [
    (Story) => (
      <div className="w-82">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AnnotationList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Filled: Story = {};
export const Empty: Story = {
  args: {
    annotations: [],
    emptySlot: <p className="px-5 py-2 text-control text-ink-2">No highlights yet</p>,
  },
};
