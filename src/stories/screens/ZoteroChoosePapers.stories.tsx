import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScreenFrame } from './ScreenFrame';

const meta = {
  title: 'Screens/Zotero/Choose papers',
  component: ScreenFrame,
  tags: ['!autodocs'],
  args: { width: 1440, height: 880 },
} satisfies Meta<typeof ScreenFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ChooseFromZotero: Story = {
  name: 'Choose from Zotero',
  args: { file: 'choose-from-zotero' },
};
export const SearchAndFilterZotero: Story = {
  name: 'Search and filter Zotero',
  args: { file: 'search-and-filter-zotero' },
};
export const TwoPdfsChooseOne: Story = {
  name: 'Two PDFs, choose one',
  args: { file: 'two-pdfs-choose-one', width: 560, height: 340 },
};
export const GettingPapersFromZotero: Story = {
  name: 'Getting papers from Zotero',
  args: { file: 'getting-papers-from-zotero' },
};
export const ZoteroOffline: Story = { name: 'Zotero, offline', args: { file: 'zotero-offline' } };
export const ZoteroIsEmpty: Story = { name: 'Zotero is empty', args: { file: 'zotero-is-empty' } };
export const NothingInZoteroMatches: Story = {
  name: 'Nothing in Zotero matches',
  args: { file: 'nothing-in-zotero-matches' },
};
export const APaperWithNoPdf: Story = {
  name: 'A paper with no PDF',
  args: { file: 'a-paper-with-no-pdf' },
};
export const WhenAZoteroPdfCantOpen: Story = {
  name: 'When a Zotero PDF can’t open',
  args: { file: 'when-a-zotero-pdf-cant-open', width: 960, height: 470 },
};
export const TabletChooseFromZotero: Story = {
  name: 'Tablet, choose from Zotero',
  args: { file: 'tablet-choose-from-zotero', width: 1194, height: 834 },
};
export const ChooseFromZoteroHighContrastDark: Story = {
  name: 'Choose from Zotero, high contrast dark',
  args: { file: 'choose-from-zotero-high-contrast-dark' },
};
export const PhoneChooseFromZotero: Story = {
  name: 'Phone, choose from Zotero',
  args: { file: 'phone-choose-from-zotero', width: 390, height: 844 },
};
export const PhoneTwoPdfsChooseOne: Story = {
  name: 'Phone, two PDFs, choose one',
  args: { file: 'phone-two-pdfs-choose-one', width: 390, height: 844 },
};
