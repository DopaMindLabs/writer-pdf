import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SelectionActions } from './SelectionActions';

const meta = {
  title: 'Library/Tools, choosing',
  component: SelectionActions,
  args: {
    count: 2,
    onSelectAll: fn(),
    onMove: fn(),
    onTag: fn(),
    onExport: fn(),
    onRemove: fn(),
    onDone: fn(),
  },
  decorators: [
    (Story) => (
      <div className="flex items-center gap-0.5">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SelectionActions>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TwoChosen: Story = {};
export const NoneChosen: Story = { args: { count: 0 } };
