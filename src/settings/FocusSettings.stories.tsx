import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { FOCUS } from '@/stories/samples/samplePreferences';
import { FocusSettings } from './FocusSettings';

const meta = {
  title: 'Settings/Focus',
  component: FocusSettings,
  args: { value: FOCUS, onChange: fn() },
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Held initial={args.value}>
      {(value, onChange) => <FocusSettings value={value} onChange={onChange} />}
    </Held>
  ),
} satisfies Meta<typeof FocusSettings>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
