import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { DEFAULT_COLOUR_NAMES } from '@/ui/highlightColour';
import { SelectionTools } from './SelectionTools';

const meta = {
  title: 'Reading/Chosen text',
  component: SelectionTools,
  args: { colours: DEFAULT_COLOUR_NAMES, onHighlight: fn(), onAction: fn() },
} satisfies Meta<typeof SelectionTools>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NewText: Story = {};
export const AlreadyHighlighted: Story = { args: { current: 'blue' } };
