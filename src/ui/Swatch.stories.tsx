import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { DEFAULT_COLOUR_NAMES } from './highlightColour';
import { Swatch } from './Swatch';

const meta = {
  title: 'Parts/Colour square',
  component: Swatch,
  args: { label: 'Key idea', colour: 'yellow', onClick: fn() },
} satisfies Meta<typeof Swatch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = {};
export const Chosen: Story = { args: { pressed: true } };
export const Touch: Story = { args: { size: 'touch', pressed: true } };
export const AllFive: Story = {
  render: ({ onClick }) => (
    <div className="flex flex-col gap-2">
      {DEFAULT_COLOUR_NAMES.map(({ colour, name }) => (
        <span key={colour} className="flex items-center gap-2 text-control">
          <Swatch label={name} colour={colour} onClick={onClick} />
          {name}
        </span>
      ))}
    </div>
  ),
};
