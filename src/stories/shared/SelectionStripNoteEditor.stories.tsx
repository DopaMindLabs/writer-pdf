import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SelectionStripNoteEditor } from '@/pdf-annotator/SelectionStripNoteEditor';
import { HIGHLIGHT_FILL } from '@/ui/highlightColour';

const meta = {
  title: 'Shared with Writer/Chosen text strip, note',
  component: SelectionStripNoteEditor,
  args: {
    colorSwatchClassName: HIGHLIGHT_FILL.yellow,
    eyebrow: 'P. 12 · Highlight + note',
    placeholder: 'Write a note',
    cancelHint: 'Esc cancels',
    saveHint: '↵ Save',
    onSave: fn(),
    onCancel: fn(),
  },
} satisfies Meta<typeof SelectionStripNoteEditor>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Written: Story = {
  args: { initialValue: 'Use this for why my model needs a warm-up window.' },
};
