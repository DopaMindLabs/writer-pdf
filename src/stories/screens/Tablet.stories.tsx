import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScreenFrame } from './ScreenFrame';

const meta = {
  title: 'Screens/Tablet',
  component: ScreenFrame,
  tags: ['!autodocs'],
  args: { width: 1194, height: 834 },
} satisfies Meta<typeof ScreenFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ReadingWithThePen: Story = {
  name: 'Reading with the pen',
  args: { file: 'tablet-reading-with-the-pen' },
};
export const TextChosen: Story = { name: 'Text chosen', args: { file: 'tablet-text-chosen' } };
export const HighlightsAndNotes: Story = {
  name: 'Highlights and notes',
  args: { file: 'tablet-highlights-and-notes' },
};
export const Contents: Story = { name: 'Contents', args: { file: 'tablet-contents' } };
export const Library: Story = { name: 'Library', args: { file: 'tablet-library' } };
export const FocusOn: Story = { name: 'Focus on', args: { file: 'tablet-focus-on' } };
export const NoPdfs: Story = { name: 'No PDFs', args: { file: 'tablet-no-pdfs' } };
export const SelectSeveral: Story = {
  name: 'Select several',
  args: { file: 'tablet-select-several' },
};
export const Settings: Story = { name: 'Settings', args: { file: 'tablet-settings' } };
