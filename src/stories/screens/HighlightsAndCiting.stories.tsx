import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScreenFrame } from './ScreenFrame';

const meta = {
  title: 'Screens/Highlights and citing',
  component: ScreenFrame,
  tags: ['!autodocs'],
  args: { width: 1440, height: 880 },
} satisfies Meta<typeof ScreenFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const HighlightsFromEveryPdf: Story = {
  name: 'Highlights from every PDF',
  args: { file: 'highlights-from-every-pdf' },
};
export const Export: Story = { name: 'Export', args: { file: 'export', width: 800, height: 580 } };
export const Cite: Story = { name: 'Cite', args: { file: 'cite', width: 560, height: 452 } };
