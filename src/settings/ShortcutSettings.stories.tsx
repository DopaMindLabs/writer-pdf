import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SHORTCUTS } from '@/stories/samples/samplePreferences';
import { ShortcutSettings } from './ShortcutSettings';

const meta = {
  title: 'Settings/Shortcuts',
  component: ShortcutSettings,
  args: { columns: SHORTCUTS, onEdit: fn() },
  parameters: { layout: 'padded' },
} satisfies Meta<typeof ShortcutSettings>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
