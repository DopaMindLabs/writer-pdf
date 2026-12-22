import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { READING } from '@/stories/samples/samplePreferences';
import { ReadingSettings } from './ReadingSettings';

const meta = {
  title: 'Settings/Reading',
  component: ReadingSettings,
  args: { value: READING, onChange: fn() },
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Held initial={args.value}>
      {(value, onChange) => <ReadingSettings value={value} onChange={onChange} />}
    </Held>
  ),
} satisfies Meta<typeof ReadingSettings>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
