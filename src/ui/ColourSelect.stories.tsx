import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { ColourSelect } from './ColourSelect';
import { DEFAULT_COLOUR_NAMES } from './highlightColour';

const meta = {
  title: 'Parts/Colour select',
  component: ColourSelect,
  args: { colours: DEFAULT_COLOUR_NAMES, value: 'blue', onChange: fn() },
  render: (args) => (
    <Held initial={args.value}>
      {(value, onChange) => <ColourSelect {...args} value={value} onChange={onChange} />}
    </Held>
  ),
} satisfies Meta<typeof ColourSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Method: Story = {};
