import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { FOCUS } from '@/stories/samples/samplePreferences';
import { FocusStart } from './FocusStart';

const meta = {
  title: 'Reading/Focus, start',
  component: FocusStart,
  args: {
    value: FOCUS,
    question: 'Why does the model need a warm-up?',
    onChange: fn(),
    onQuestionChange: fn(),
    onCancel: fn(),
    onStart: fn(),
  },
} satisfies Meta<typeof FocusStart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OneQuestion: Story = {
  render: (args) => (
    <Held initial={args.value}>
      {(value, onChange) => (
        <Held initial={args.question}>
          {(question, onQuestionChange) => (
            <FocusStart
              {...args}
              value={value}
              onChange={onChange}
              question={question}
              onQuestionChange={onQuestionChange}
            />
          )}
        </Held>
      )}
    </Held>
  ),
};
