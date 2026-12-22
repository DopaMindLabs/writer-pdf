import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScreenFrame } from './ScreenFrame';

const meta = {
  title: 'Screens/Settings',
  component: ScreenFrame,
  tags: ['!autodocs'],
  args: { width: 1440, height: 880 },
} satisfies Meta<typeof ScreenFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Reading: Story = { name: 'Reading', args: { file: 'settings-reading' } };
export const Highlights: Story = { name: 'Highlights', args: { file: 'settings-highlights' } };
export const Focus: Story = { name: 'Focus', args: { file: 'settings-focus' } };
export const Citations: Story = { name: 'Citations', args: { file: 'settings-citations' } };
export const Appearance: Story = { name: 'Appearance', args: { file: 'settings-appearance' } };
export const PenAndTouch: Story = {
  name: 'Pen and touch',
  args: { file: 'settings-pen-and-touch' },
};
export const Buttons: Story = { name: 'Buttons', args: { file: 'settings-buttons' } };
export const Shortcuts: Story = { name: 'Shortcuts', args: { file: 'settings-shortcuts' } };
export const LibraryAndBackup: Story = {
  name: 'Library and backup',
  args: { file: 'settings-library-and-backup' },
};
