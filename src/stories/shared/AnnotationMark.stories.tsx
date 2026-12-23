import type { Meta, StoryObj } from '@storybook/react-vite';
import { SAMPLE_ANNOTATIONS } from '@/stories/samples/sampleAnnotations';
import { AnnotationMark } from '@dopamindlabs/writer-pdf/annotations';

const meta = {
  title: 'Shared with Writer/Mark on the page',
  component: AnnotationMark,
  args: { annotation: SAMPLE_ANNOTATIONS[0], getMarkLabel: ({ quote }) => quote },
  decorators: [
    (Story) => (
      <div className="relative h-40 w-100 bg-page-white outline outline-rule">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AnnotationMark>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Highlight: Story = {};
export const Underline: Story = { args: { annotation: SAMPLE_ANNOTATIONS[1] } };
export const StrikeThrough: Story = { args: { annotation: SAMPLE_ANNOTATIONS[2] } };
