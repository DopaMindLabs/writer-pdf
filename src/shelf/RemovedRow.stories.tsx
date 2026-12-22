import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SAMPLE_REMOVED } from '@/stories/samples/sampleLibrary';
import { RemovedRow } from './RemovedRow';

const meta = {
  title: 'Library/Recently removed',
  component: RemovedRow,
  args: { pdf: SAMPLE_REMOVED[0], onPutBack: fn(), onDelete: fn() },
} satisfies Meta<typeof RemovedRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const List: Story = {
  render: (args) => (
    <ul className="w-180 max-w-full">
      {SAMPLE_REMOVED.map((pdf) => (
        <RemovedRow key={pdf.id} {...args} pdf={pdf} />
      ))}
    </ul>
  ),
};
