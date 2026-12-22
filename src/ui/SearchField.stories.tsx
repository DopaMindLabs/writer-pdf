import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { SearchField } from './SearchField';

const meta = {
  title: 'Parts/Search field',
  component: SearchField,
  args: { label: 'Search every PDF', value: '', onChange: fn() },
  render: (args) => (
    <div className="w-60">
      <Held initial={args.value}>
        {(value, onChange) => <SearchField {...args} value={value} onChange={onChange} />}
      </Held>
    </div>
  ),
} satisfies Meta<typeof SearchField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Filled: Story = { args: { value: 'attractor' } };
export const Touch: Story = { args: { size: 'touch', value: 'attractor' } };
