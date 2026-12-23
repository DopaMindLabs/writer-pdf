import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScreenFrame } from './ScreenFrame';

const meta = {
  title: 'Screens/Zotero/Add a PDF',
  component: ScreenFrame,
  tags: ['!autodocs'],
  args: { width: 1440, height: 880 },
} satisfies Meta<typeof ScreenFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AddAPdfChooseWhere: Story = {
  name: 'Add a PDF, choose where',
  args: { file: 'add-a-pdf-choose-where', width: 720, height: 510 },
};
export const AddSeveralPdfsChooseWhere: Story = {
  name: 'Add several PDFs, choose where',
  args: { file: 'add-several-pdfs-choose-where', width: 760, height: 560 },
};
export const ChooseThePaperItBelongsTo: Story = {
  name: 'Choose the paper it belongs to',
  args: { file: 'choose-the-paper-it-belongs-to', width: 560, height: 430 },
};
export const SavingToZotero: Story = {
  name: 'Saving to Zotero',
  args: { file: 'saving-to-zotero', width: 620, height: 430 },
};
export const WhenSavingToZoteroStops: Story = {
  name: 'When saving to Zotero stops',
  args: { file: 'when-saving-to-zotero-stops', width: 620, height: 520 },
};
export const LibraryWithZoteroPapers: Story = {
  name: 'Library with Zotero papers',
  args: { file: 'library-with-zotero-papers' },
};
export const TabletChooseWhereToKeepAPdf: Story = {
  name: 'Tablet, choose where to keep a PDF',
  args: { file: 'tablet-choose-where-to-keep-a-pdf', width: 1194, height: 834 },
};
export const PhoneChooseWhereToKeepAPdf: Story = {
  name: 'Phone, choose where to keep a PDF',
  args: { file: 'phone-choose-where-to-keep-a-pdf', width: 390, height: 844 },
};
export const PhoneSavingToZoteroOneStopped: Story = {
  name: 'Phone, saving to Zotero, one stopped',
  args: { file: 'phone-saving-to-zotero-one-stopped', width: 390, height: 844 },
};
