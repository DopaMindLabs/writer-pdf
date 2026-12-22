import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { ContinueCard } from './ContinueCard';

const meta = {
  title: 'Library/Continue reading',
  component: ContinueCard,
  args: {
    title: 'Dynamic systems theory',
    place: 'Page 12, from “The practical point is modest”',
    onContinue: fn(),
  },
  decorators: [
    (Story) => (
      <div className="w-180 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ContinueCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Ready: Story = {};
export const WhileChoosing: Story = { args: { disabled: true } };
