import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { ShortcutKeys } from './ShortcutKeys';

const meta = {
  title: 'Parts/Shortcut keys',
  component: ShortcutKeys,
  args: { action: 'Full screen', keys: ['⌘', '⇧', 'F'], onEdit: fn() },
} satisfies Meta<typeof ShortcutKeys>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ThreeKeys: Story = {};
export const OneKey: Story = { args: { action: 'Focus', keys: ['F'] } };
