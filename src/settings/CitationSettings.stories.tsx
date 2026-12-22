import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { CITATIONS } from '@/stories/samples/samplePreferences';
import { CitationSettings } from './CitationSettings';

const meta = {
  title: 'Settings/Citations',
  component: CitationSettings,
  args: { value: CITATIONS, onChange: fn() },
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Held initial={args.value}>
      {(value, onChange) => <CitationSettings value={value} onChange={onChange} />}
    </Held>
  ),
} satisfies Meta<typeof CitationSettings>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
