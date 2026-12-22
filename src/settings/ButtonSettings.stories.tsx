import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { BUTTONS } from '@/stories/samples/samplePreferences';
import { ButtonSettings } from './ButtonSettings';

const meta = {
  title: 'Settings/Buttons',
  component: ButtonSettings,
  args: { value: BUTTONS, onChange: fn() },
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Held initial={args.value}>
      {(value, onChange) => <ButtonSettings value={value} onChange={onChange} />}
    </Held>
  ),
} satisfies Meta<typeof ButtonSettings>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
