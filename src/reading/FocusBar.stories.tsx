import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { FocusBar } from './FocusBar';

const meta = {
  title: 'Reading/Focus, while reading',
  component: FocusBar,
  args: {
    question: 'Why does the model need a warm-up?',
    minutesUsed: 14,
    minutes: 25,
    onLeave: fn(),
  },
  parameters: { layout: 'padded' },
} satisfies Meta<typeof FocusBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TimeLimit: Story = {};
export const NoLimit: Story = { args: { minutes: undefined } };
