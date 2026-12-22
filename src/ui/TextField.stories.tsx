import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { TextField } from './TextField';

const meta = {
  title: 'Parts/Text field',
  component: TextField,
  args: { label: 'Title', value: 'Small samples, large claims', onChange: fn() },
  render: (args) => (
    <div className="w-80">
      <Held initial={args.value}>
        {(value, onChange) => <TextField {...args} value={value} onChange={onChange} />}
      </Held>
    </div>
  ),
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Filled: Story = {};
export const Empty: Story = { args: { value: '' } };
