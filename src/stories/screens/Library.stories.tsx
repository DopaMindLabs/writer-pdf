import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScreenFrame } from './ScreenFrame';

const meta = {
  title: 'Screens/Library and search',
  component: ScreenFrame,
  tags: ['!autodocs'],
  args: { width: 1440, height: 880 },
} satisfies Meta<typeof ScreenFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Library: Story = { name: 'Library', args: { file: 'library' } };
export const FirstOpen: Story = { name: 'First open', args: { file: 'first-open' } };
export const SearchEveryPdf: Story = {
  name: 'Search every PDF',
  args: { file: 'search-every-pdf' },
};
export const AddAPdf: Story = {
  name: 'Add a PDF',
  args: { file: 'add-a-pdf', width: 720, height: 520 },
};
export const WhenAPdfWontOpen: Story = {
  name: 'When a PDF won’t open',
  args: { file: 'when-a-pdf-wont-open', width: 960, height: 620 },
};
