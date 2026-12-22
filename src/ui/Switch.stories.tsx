import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { Switch } from './Switch';

const meta = {
  title: 'Parts/Switch',
  component: Switch,
  args: { label: 'Show highlights', checked: true, onChange: fn() },
  render: (args) => (
    <Held initial={args.checked}>
      {(checked, onChange) => <Switch {...args} checked={checked} onChange={onChange} />}
    </Held>
  ),
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const On: Story = {};
export const Off: Story = { args: { checked: false } };
