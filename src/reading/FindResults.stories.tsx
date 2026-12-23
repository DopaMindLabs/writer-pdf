import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { useArgs } from 'storybook/preview-api';
import { SAMPLE_RESULTS } from '@/stories/samples/sampleReading';
import { SearchField } from '@/ui/SearchField';
import { SidePanel } from './SidePanel';
import { FindResults } from './FindResults';

const meta = {
  title: 'Reading/Find',
  component: FindResults,
  args: { query: 'attractor', results: SAMPLE_RESULTS, current: 0, onCurrentChange: fn() },
  render: function Render(args) {
    const [, update] = useArgs();
    return (
      <div className="h-110">
        <SidePanel title="Find" side="left" onClose={fn()}>
          <div className="px-5 pb-2.5">
            <SearchField
              label="Find in this PDF"
              value={args.query}
              onChange={(query) => {
                update({ query, current: 0 });
              }}
            />
          </div>
          <FindResults
            {...args}
            onCurrentChange={(current) => {
              args.onCurrentChange(current);
              update({ current });
            }}
          />
        </SidePanel>
      </div>
    );
  },
} satisfies Meta<typeof FindResults>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Found: Story = {};
export const NothingFound: Story = { args: { query: 'atractor', results: [] } };

export const LiteralMatch: Story = {
  args: {
    query: 'PDF.',
    results: [{ id: '1', page: 1, text: 'İstanbul PDF. Another pdf. PDFx' }],
  },
};
