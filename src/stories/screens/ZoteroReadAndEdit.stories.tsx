import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScreenFrame } from './ScreenFrame';

const meta = {
  title: 'Screens/Zotero/Read and edit',
  component: ScreenFrame,
  tags: ['!autodocs'],
  args: { width: 1440, height: 880 },
} satisfies Meta<typeof ScreenFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ReadingAZoteroPaper: Story = {
  name: 'Reading a Zotero paper',
  args: { file: 'reading-a-zotero-paper' },
};
export const HighlightsAndNotesWithZotero: Story = {
  name: 'Highlights and notes, with Zotero',
  args: { file: 'highlights-and-notes-with-zotero' },
};
export const ACommentOrAPrivateNote: Story = {
  name: 'A comment, or a private note',
  args: { file: 'a-comment-or-a-private-note' },
};
export const AZoteroNote: Story = { name: 'A Zotero note', args: { file: 'a-zotero-note' } };
export const AZoteroPaperYouCanOnlyRead: Story = {
  name: 'A Zotero paper you can only read',
  args: { file: 'a-zotero-paper-you-can-only-read' },
};
export const EditReference: Story = {
  name: 'Edit reference',
  args: { file: 'edit-reference', width: 880, height: 700 },
};
export const DeleteAHighlightOrNote: Story = {
  name: 'Delete a highlight or note',
  args: { file: 'delete-a-highlight-or-note', width: 960, height: 560 },
};
export const DeletedHighlightsAndNotes: Story = {
  name: 'Deleted highlights and notes',
  args: { file: 'deleted-highlights-and-notes' },
};
export const TabletHighlightsAndNotesWithZotero: Story = {
  name: 'Tablet, highlights and notes with Zotero',
  args: { file: 'tablet-highlights-and-notes-with-zotero', width: 1194, height: 834 },
};
export const HighlightsAndNotesHighContrastLight: Story = {
  name: 'Highlights and notes, high contrast light',
  args: { file: 'highlights-and-notes-high-contrast-light' },
};
export const PhoneReadingAZoteroPaper: Story = {
  name: 'Phone, reading a Zotero paper',
  args: { file: 'phone-reading-a-zotero-paper', width: 390, height: 844 },
};
export const PhoneHighlightsAndNotesWithZotero: Story = {
  name: 'Phone, highlights and notes with Zotero',
  args: { file: 'phone-highlights-and-notes-with-zotero', width: 390, height: 844 },
};
export const PhoneACommentOrAPrivateNote: Story = {
  name: 'Phone, a comment or a private note',
  args: { file: 'phone-a-comment-or-a-private-note', width: 390, height: 844 },
};
export const PhoneEditReference: Story = {
  name: 'Phone, edit reference',
  args: { file: 'phone-edit-reference', width: 390, height: 844 },
};
export const PhoneDeleteAHighlight: Story = {
  name: 'Phone, delete a highlight',
  args: { file: 'phone-delete-a-highlight', width: 390, height: 844 },
};
