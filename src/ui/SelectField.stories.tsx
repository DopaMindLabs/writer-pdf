import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { SelectField } from './SelectField';

const meta = {
  title: 'Parts/Select field',
  component: SelectField,
  args: {
    label: 'Collection',
    value: 'methods',
    onChange: fn(),
    choices: [
      { value: 'thesis', label: 'Thesis reading' },
      { value: 'lectures', label: 'Lectures' },
      { value: 'methods', label: 'Methods' },
    ],
  },
  render: (args) => (
    <Held initial={args.value}>
      {(value, onChange) => <SelectField {...args} value={value} onChange={onChange} />}
    </Held>
  ),
} satisfies Meta<typeof SelectField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Collection: Story = {};
