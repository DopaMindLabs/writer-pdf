import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { ArrowUpDownIcon, ShareIcon } from '@dopamindlabs/writer-ui';
import { Held } from '@/stories/Held';
import { SAMPLE_HIGHLIGHTS } from '@/stories/samples/sampleReading';
import { DEFAULT_COLOUR_NAMES, type HighlightColour } from '@/ui/highlightColour';
import { IconButton } from '@/ui/IconButton';
import { ColourFilter } from './ColourFilter';
import { SidePanel } from './SidePanel';
import { HighlightList } from './HighlightList';

const meta = {
  title: 'Reading/Highlights and notes',
  component: HighlightList,
  args: { highlights: SAMPLE_HIGHLIGHTS, onOpen: fn() },
} satisfies Meta<typeof HighlightList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Panel: Story = {
  render: (args) => (
    <div className="h-160">
      <SidePanel
        title="Highlights and notes"
        side="right"
        onClose={fn()}
        actions={
          <>
            <IconButton label="Sort" icon={ArrowUpDownIcon} />
            <IconButton label="Export highlights" icon={ShareIcon} />
          </>
        }
      >
        <Held<HighlightColour | undefined> initial={undefined}>
          {(colour, setColour) => (
            <>
              <div className="px-5 pb-1.5">
                <ColourFilter colours={DEFAULT_COLOUR_NAMES} value={colour} onChange={setColour} />
              </div>
              <HighlightList
                {...args}
                highlights={args.highlights.filter((item) => !colour || item.colour === colour)}
              />
            </>
          )}
        </Held>
      </SidePanel>
    </div>
  ),
};
