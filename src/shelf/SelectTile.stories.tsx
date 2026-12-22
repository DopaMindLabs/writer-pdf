import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { SAMPLE_PDFS } from '@/stories/samples/sampleLibrary';
import { SelectTile } from './SelectTile';

const meta = {
  title: 'Library/PDF tile, choosing',
  component: SelectTile,
  args: { pdf: SAMPLE_PDFS[4], selected: true, onToggle: fn() },
  render: (args) => (
    <div className="w-40">
      <Held initial={args.selected}>
        {(selected, onChange) => (
          <SelectTile
            {...args}
            selected={selected}
            onToggle={() => {
              onChange(!selected);
            }}
          />
        )}
      </Held>
    </div>
  ),
} satisfies Meta<typeof SelectTile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Chosen: Story = {};
export const NotChosen: Story = { args: { selected: false } };
