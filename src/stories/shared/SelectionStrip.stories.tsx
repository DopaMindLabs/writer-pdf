import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SampleStrip } from '@/stories/samples/SampleStrip';
import { DEFAULT_COLOUR_NAMES, HIGHLIGHT_FILL } from '@/ui/highlightColour';

const meta = {
  title: 'Shared with Writer/Chosen text strip',
  component: SampleStrip,
  args: {
    capture: {
      page: 12,
      rects: [{ x: 0.1, y: 0.6, w: 0.7, h: 0.07 }],
      quote: 'The change is sudden even though the strength rises smoothly.',
    },
    colors: DEFAULT_COLOUR_NAMES.map(({ colour, name }) => ({
      id: colour,
      label: name,
      swatchClassName: HIGHLIGHT_FILL[colour],
    })),
    currentColorId: 'yellow',
    labels: {
      toolbar: 'Chosen text',
      underline: 'Underline',
      strikethrough: 'Strike through',
      note: 'Note',
      cite: 'Cite',
      noteEyebrow: 'P. 12 · Highlight + note',
      noteCancelHint: 'Esc cancels',
      noteSaveHint: '↵ Save',
      notePlaceholder: 'Write a note',
    },
    onPickColor: fn(),
    onUnderline: fn(),
    onStrikethrough: fn(),
    onSaveNote: fn(),
    onCite: fn(),
    onDismiss: fn(),
  },
} satisfies Meta<typeof SampleStrip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {};
