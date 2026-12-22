import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { HIGHLIGHTS } from '@/stories/samples/samplePreferences';
import { HighlightSettings } from './HighlightSettings';

const meta = {
  title: 'Settings/Highlights',
  component: HighlightSettings,
  args: { value: HIGHLIGHTS, onChange: fn() },
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Held initial={args.value}>
      {(value, onChange) => <HighlightSettings value={value} onChange={onChange} />}
    </Held>
  ),
} satisfies Meta<typeof HighlightSettings>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
