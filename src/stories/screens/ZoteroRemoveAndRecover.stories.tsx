import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScreenFrame } from './ScreenFrame';

const meta = {
  title: 'Screens/Zotero/Remove and recover',
  component: ScreenFrame,
  tags: ['!autodocs'],
  args: { width: 1440, height: 880 },
} satisfies Meta<typeof ScreenFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MenuOfAZoteroPaper: Story = {
  name: 'Menu of a Zotero paper',
  args: { file: 'menu-of-a-zotero-paper' },
};
export const ZoteroPaperRemovedWithUndo: Story = {
  name: 'Zotero paper removed, with undo',
  args: { file: 'zotero-paper-removed-with-undo' },
};
export const RemovedPapersZoteroAndLocal: Story = {
  name: 'Removed papers, Zotero and local',
  args: { file: 'removed-papers-zotero-and-local' },
};
export const HighlightsOfAPaperYouRemoved: Story = {
  name: 'Highlights of a paper you removed',
  args: { file: 'highlights-of-a-paper-you-removed' },
};
export const PdfGoneSavedWorkKept: Story = {
  name: 'PDF gone, saved work kept',
  args: { file: 'pdf-gone-saved-work-kept' },
};
export const FindThePdfAgain: Story = {
  name: 'Find the PDF again',
  args: { file: 'find-the-pdf-again', width: 960, height: 540 },
};
export const DisconnectFromZotero: Story = {
  name: 'Disconnect from Zotero',
  args: { file: 'disconnect-from-zotero', width: 560, height: 420 },
};
export const DeleteSavedWorkForGood: Story = {
  name: 'Delete saved work for good',
  args: { file: 'delete-saved-work-for-good', width: 960, height: 330 },
};
export const DisconnectedWorkKept: Story = {
  name: 'Disconnected, work kept',
  args: { file: 'disconnected-work-kept' },
};
export const TabletPdfGoneSavedWorkKept: Story = {
  name: 'Tablet, PDF gone, saved work kept',
  args: { file: 'tablet-pdf-gone-saved-work-kept', width: 1194, height: 834 },
};
export const PhoneZoteroPaperRemoved: Story = {
  name: 'Phone, Zotero paper removed',
  args: { file: 'phone-zotero-paper-removed', width: 390, height: 844 },
};
export const PhonePdfGoneSavedWorkKept: Story = {
  name: 'Phone, PDF gone, saved work kept',
  args: { file: 'phone-pdf-gone-saved-work-kept', width: 390, height: 844 },
};
export const PhoneDisconnect: Story = {
  name: 'Phone, disconnect',
  args: { file: 'phone-disconnect', width: 390, height: 844 },
};
export const PhoneRemovedPapers: Story = {
  name: 'Phone, removed papers',
  args: { file: 'phone-removed-papers', width: 390, height: 844 },
};
export const PhonePdfGoneHighContrastDark: Story = {
  name: 'Phone, PDF gone, high contrast dark',
  args: { file: 'phone-pdf-gone-high-contrast-dark', width: 390, height: 844 },
};
