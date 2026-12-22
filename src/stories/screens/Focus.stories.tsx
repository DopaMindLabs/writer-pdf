import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScreenFrame } from './ScreenFrame';

const meta = {
  title: 'Screens/Focus',
  component: ScreenFrame,
  tags: ['!autodocs'],
  args: { width: 1440, height: 880 },
} satisfies Meta<typeof ScreenFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Start: Story = {
  name: 'Start',
  args: { file: 'focus-start', width: 520, height: 610 },
};
export const Reading: Story = { name: 'Reading', args: { file: 'focus-reading' } };
export const Done: Story = { name: 'Done', args: { file: 'focus-done' } };
