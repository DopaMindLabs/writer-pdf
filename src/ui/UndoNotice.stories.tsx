import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { UndoNotice } from './UndoNotice';

const meta = {
  title: 'Parts/Undo notice',
  component: UndoNotice,
  args: { message: '“Timing and touch” removed', onUndo: fn() },
} satisfies Meta<typeof UndoNotice>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OneRemoved: Story = {};
export const SeveralRemoved: Story = { args: { message: '3 PDFs removed' } };
