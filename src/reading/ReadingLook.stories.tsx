import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { READING } from '@/stories/samples/samplePreferences';
import { ReadingLook } from './ReadingLook';

const meta = {
  title: 'Reading/Reading look',
  component: ReadingLook,
  args: {
    value: READING,
    fade: false,
    onChange: fn(),
    onFadeChange: fn(),
    onClose: fn(),
  },
} satisfies Meta<typeof ReadingLook>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Cream: Story = {
  render: (args) => (
    <Held initial={args.value}>
      {(value, onChange) => (
        <Held initial={args.fade}>
          {(fade, onFadeChange) => (
            <ReadingLook
              {...args}
              value={value}
              onChange={onChange}
              fade={fade}
              onFadeChange={onFadeChange}
            />
          )}
        </Held>
      )}
    </Held>
  ),
};
