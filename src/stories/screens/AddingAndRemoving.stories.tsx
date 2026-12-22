import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScreenFrame } from './ScreenFrame';

const meta = {
  title: 'Screens/Adding, removing and empty',
  component: ScreenFrame,
  tags: ['!autodocs'],
  args: { width: 1440, height: 880 },
} satisfies Meta<typeof ScreenFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DropPdfsToAdd: Story = {
  name: 'Drop PDFs to add',
  args: { file: 'drop-pdfs-to-add' },
};
export const AddSeveralPdfs: Story = {
  name: 'Add several PDFs',
  args: { file: 'add-several-pdfs', width: 720, height: 590 },
};
export const OnePdfsMenu: Story = { name: 'One PDF’s menu', args: { file: 'one-pdfs-menu' } };
export const RemovedWithUndo: Story = {
  name: 'Removed, with undo',
  args: { file: 'removed-with-undo' },
};
export const SelectSeveral: Story = { name: 'Select several', args: { file: 'select-several' } };
export const RecentlyRemoved: Story = {
  name: 'Recently removed',
  args: { file: 'recently-removed' },
};
export const DeleteForGood: Story = {
  name: 'Delete for good',
  args: { file: 'delete-for-good', width: 960, height: 300 },
};
export const EveryPdfRemoved: Story = {
  name: 'Every PDF removed',
  args: { file: 'every-pdf-removed' },
};
export const EmptyCollection: Story = {
  name: 'Empty collection',
  args: { file: 'empty-collection' },
};
export const NoHighlightsYet: Story = {
  name: 'No highlights yet',
  args: { file: 'no-highlights-yet' },
};
export const SearchFindsNothing: Story = {
  name: 'Search finds nothing',
  args: { file: 'search-finds-nothing' },
};
