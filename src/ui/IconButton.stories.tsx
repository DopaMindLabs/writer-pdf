import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { HighlighterIcon } from '@dopamindlabs/writer-ui';
import { IconButton } from './IconButton';

const meta = {
  title: 'Parts/Icon button',
  component: IconButton,
  args: { label: 'Highlight', icon: HighlighterIcon, onClick: fn() },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Action: Story = {};
export const Off: Story = { args: { pressed: false } };
export const On: Story = { args: { pressed: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Touch: Story = { args: { size: 'touch', pressed: true } };
