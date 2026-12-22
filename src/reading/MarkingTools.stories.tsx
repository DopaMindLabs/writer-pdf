import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { MarkingTools } from './MarkingTools';

const meta = {
  title: 'Reading/Marking tools',
  component: MarkingTools,
  args: {
    tool: 'select',
    colour: { colour: 'yellow', name: 'Key idea' },
    onToolChange: fn(),
    onColour: fn(),
    onUndo: fn(),
    onRedo: fn(),
  },
  render: (args) => (
    <Held initial={args.tool}>
      {(tool, onChange) => <MarkingTools {...args} tool={tool} onToolChange={onChange} />}
    </Held>
  ),
} satisfies Meta<typeof MarkingTools>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};
export const Tablet: Story = { args: { direction: 'column', size: 'touch' } };
export const ScannedPdf: Story = {
  args: { tool: 'box', shown: ['note', 'box', 'pen', 'eraser'] },
};
export const Focus: Story = { args: { tool: 'highlight', shown: ['highlight', 'note'] } };
