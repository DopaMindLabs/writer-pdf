import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { SHELVES } from '@/shelf/shelves';
import { ChipGroup } from './ChipGroup';

const meta = {
  title: 'Parts/Chip group',
  component: ChipGroup,
  args: { label: 'Put them in', choices: SHELVES, value: 'toRead', onChange: fn() },
  render: (args) => (
    <Held initial={args.value}>
      {(value, onChange) => <ChipGroup {...args} value={value} onChange={onChange} />}
    </Held>
  ),
} satisfies Meta<typeof ChipGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OneOfThree: Story = {};
export const Touch: Story = { args: { size: 'touch' } };
