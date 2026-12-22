import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { FocusEnd } from './FocusEnd';

const meta = {
  title: 'Reading/Focus, done',
  component: FocusEnd,
  args: {
    minutes: 25,
    found: 'Early steps still carry the starting point.',
    nextStart: 'Page 13, coupled systems',
    onFoundChange: fn(),
    onNextStartChange: fn(),
    onMoreTime: fn(),
    onStop: fn(),
    onBreak: fn(),
  },
} satisfies Meta<typeof FocusEnd>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Finished: Story = {
  render: (args) => (
    <Held initial={{ found: args.found, nextStart: args.nextStart }}>
      {(value, setValue) => (
        <FocusEnd
          {...args}
          {...value}
          onFoundChange={(found) => {
            setValue({ ...value, found });
          }}
          onNextStartChange={(nextStart) => {
            setValue({ ...value, nextStart });
          }}
        />
      )}
    </Held>
  ),
};
