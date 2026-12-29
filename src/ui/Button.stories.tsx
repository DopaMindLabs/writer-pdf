import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { PlusIcon } from '@dopamindlabs/writer-ui';
import { Button } from './Button';

const meta = {
  title: 'Parts/Button',
  component: Button,
  args: { children: 'Add PDF', onClick: fn() },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = { args: { kind: 'primary' } };
export const Secondary: Story = { args: { children: 'Cancel' } };
export const WithIcon: Story = { args: { kind: 'primary', icon: PlusIcon } };
export const Disabled: Story = { args: { kind: 'primary', disabled: true } };
export const Touch: Story = { args: { kind: 'primary', size: 'touch' } };
