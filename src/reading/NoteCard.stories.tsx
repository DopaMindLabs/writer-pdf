import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { DEFAULT_COLOUR_NAMES } from '@/ui/highlightColour';
import { NoteCard, type NoteKind } from './NoteCard';

const meta = {
  title: 'Reading/Note',
  component: NoteCard,
  args: {
    colours: DEFAULT_COLOUR_NAMES,
    colour: 'blue',
    note: 'Use this for why my model needs a warm-up window.',
    onColourChange: fn(),
    onNoteChange: fn(),
    onTag: fn(),
    onDelete: fn(),
    onCancel: fn(),
    onSave: fn(),
  },
  render: (args) => (
    <Held initial={{ colour: args.colour, note: args.note }}>
      {(value, setValue) => (
        <NoteCard
          {...args}
          {...value}
          onColourChange={(colour) => {
            setValue({ ...value, colour });
          }}
          onNoteChange={(note) => {
            setValue({ ...value, note });
          }}
        />
      )}
    </Held>
  ),
} satisfies Meta<typeof NoteCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Written: Story = {};
export const Empty: Story = { args: { note: '' } };

export const OnAZoteroPaper: Story = {
  render: (args) => (
    <Held<NoteKind> initial="comment">
      {(kind, onKindChange) => <NoteCard {...args} {...{ kind, onKindChange }} />}
    </Held>
  ),
};
