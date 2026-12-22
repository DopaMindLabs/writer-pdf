import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScreenFrame } from './ScreenFrame';

const meta = {
  title: 'Screens/Phone',
  component: ScreenFrame,
  tags: ['!autodocs'],
  args: { width: 390, height: 844 },
} satisfies Meta<typeof ScreenFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Library: Story = { name: 'Library', args: { file: 'phone-library' } };
export const Reading: Story = { name: 'Reading', args: { file: 'phone-reading' } };
export const TextChosen: Story = { name: 'Text chosen', args: { file: 'phone-text-chosen' } };
export const ContentsAndPages: Story = {
  name: 'Contents and pages',
  args: { file: 'phone-contents-and-pages' },
};
export const HighlightsAndNotes: Story = {
  name: 'Highlights and notes',
  args: { file: 'phone-highlights-and-notes' },
};
export const Find: Story = { name: 'Find', args: { file: 'phone-find' } };
export const ReadingLook: Story = { name: 'Reading look', args: { file: 'phone-reading-look' } };
export const FocusOn: Story = { name: 'Focus on', args: { file: 'phone-focus-on' } };
export const NoPdfs: Story = { name: 'No PDFs', args: { file: 'phone-no-pdfs' } };
export const AddAPdf: Story = { name: 'Add a PDF', args: { file: 'phone-add-a-pdf' } };
export const OnePdfsMenu: Story = { name: 'One PDF’s menu', args: { file: 'phone-one-pdfs-menu' } };
export const RemovedWithUndo: Story = {
  name: 'Removed with undo',
  args: { file: 'phone-removed-with-undo' },
};
export const SelectSeveral: Story = {
  name: 'Select several',
  args: { file: 'phone-select-several' },
};
export const RecentlyRemoved: Story = {
  name: 'Recently removed',
  args: { file: 'phone-recently-removed' },
};
export const LibraryMenu: Story = { name: 'Library menu', args: { file: 'phone-library-menu' } };
export const Settings: Story = { name: 'Settings', args: { file: 'phone-settings' } };
export const ReadingSettings: Story = {
  name: 'Reading settings',
  args: { file: 'phone-reading-settings' },
};
export const HighlightSettings: Story = {
  name: 'Highlight settings',
  args: { file: 'phone-highlight-settings' },
};
