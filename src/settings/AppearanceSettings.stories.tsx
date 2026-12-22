import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { APPEARANCE } from '@/stories/samples/samplePreferences';
import { AppearanceSettings } from './AppearanceSettings';

const meta = {
  title: 'Settings/Appearance',
  component: AppearanceSettings,
  args: { value: APPEARANCE, onChange: fn() },
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Held initial={args.value}>
      {(value, onChange) => <AppearanceSettings value={value} onChange={onChange} />}
    </Held>
  ),
} satisfies Meta<typeof AppearanceSettings>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
