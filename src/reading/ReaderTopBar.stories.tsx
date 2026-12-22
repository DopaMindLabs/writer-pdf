import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import type { ReaderAction } from './readerPanels';
import { Held } from '@/stories/Held';
import { ReaderTopBar } from './ReaderTopBar';

const meta = {
  title: 'Reading/Top bar',
  component: ReaderTopBar,
  args: { title: 'Dynamic systems theory', onBack: fn(), onAction: fn() },
  parameters: { layout: 'padded' },
  render: (args) => (
    <Held<ReaderAction | undefined> initial={args.open}>
      {(open, setOpen) => (
        <ReaderTopBar
          {...args}
          open={open}
          onAction={(action) => {
            args.onAction(action);
            setOpen(action === open ? undefined : action);
          }}
        />
      )}
    </Held>
  ),
} satisfies Meta<typeof ReaderTopBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Reading: Story = {};
export const HighlightsOpen: Story = { args: { open: 'highlights' } };
export const Bookmarked: Story = { args: { bookmarked: true } };
