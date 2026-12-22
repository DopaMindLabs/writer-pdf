import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScreenFrame } from './ScreenFrame';

const meta = {
  title: 'Screens/Reading',
  component: ScreenFrame,
  tags: ['!autodocs'],
  args: { width: 1440, height: 880 },
} satisfies Meta<typeof ScreenFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Reading: Story = { name: 'Reading', args: { file: 'reading' } };
export const TextChosen: Story = { name: 'Text chosen', args: { file: 'text-chosen' } };
export const AddANote: Story = { name: 'Add a note', args: { file: 'add-a-note' } };
export const HighlightsAndNotes: Story = {
  name: 'Highlights and notes',
  args: { file: 'highlights-and-notes' },
};
export const Contents: Story = { name: 'Contents', args: { file: 'contents' } };
export const Pages: Story = { name: 'Pages', args: { file: 'pages' } };
export const FindInThisPdf: Story = {
  name: 'Find in this PDF',
  args: { file: 'find-in-this-pdf' },
};
export const ReadingLook: Story = { name: 'Reading look', args: { file: 'reading-look' } };
export const BoxAFigure: Story = { name: 'Box a figure', args: { file: 'box-a-figure' } };
export const MoreMenu: Story = { name: 'More menu', args: { file: 'more-menu' } };
export const TwoPdfsSideBySide: Story = {
  name: 'Two PDFs side by side',
  args: { file: 'two-pdfs-side-by-side' },
};
export const FullScreenDark: Story = {
  name: 'Full screen, dark',
  args: { file: 'full-screen-dark' },
};
export const AScanNoTextToChoose: Story = {
  name: 'A scan, no text to choose',
  args: { file: 'a-scan-no-text-to-choose' },
};
