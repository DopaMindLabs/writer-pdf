import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { PEN } from '@/stories/samples/samplePreferences';
import { PenSettings } from './PenSettings';

const meta = {
  title: 'Settings/Pen and touch',
  component: PenSettings,
  args: { value: PEN, onChange: fn() },
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Held initial={args.value}>
      {(value, onChange) => <PenSettings value={value} onChange={onChange} />}
    </Held>
  ),
} satisfies Meta<typeof PenSettings>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
