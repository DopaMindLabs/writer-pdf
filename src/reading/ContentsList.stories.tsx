import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { SAMPLE_CONTENTS } from '@/stories/samples/sampleReading';
import { PanelTabs, type ContentsTab } from './PanelTabs';
import { SidePanel } from './SidePanel';
import { ContentsList } from './ContentsList';

const meta = {
  title: 'Reading/Contents',
  component: ContentsList,
  args: { entries: SAMPLE_CONTENTS, page: 12, onOpen: fn() },
} satisfies Meta<typeof ContentsList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Panel: Story = {
  render: (args) => (
    <div className="h-130">
      <SidePanel
        title="Contents and pages"
        side="left"
        onClose={fn()}
        tabs={
          <Held<ContentsTab> initial="contents">
            {(tab, setTab) => <PanelTabs value={tab} onChange={setTab} />}
          </Held>
        }
      >
        <Held initial={args.page}>
          {(page, setPage) => (
            <div className="pt-2.5">
              <ContentsList {...args} page={page} onOpen={setPage} />
            </div>
          )}
        </Held>
      </SidePanel>
    </div>
  ),
};
