import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { useArgs } from 'storybook/preview-api';
import { isReaderPanel } from './readerPanels';
import { ReaderTopBar } from './ReaderTopBar';

const meta = {
  title: 'Reading/Top bar',
  component: ReaderTopBar,
  args: { title: 'Dynamic systems theory', onBack: fn(), onAction: fn() },
  parameters: { layout: 'padded' },
  render: function Render(args) {
    const [, updateArgs] = useArgs();
    return (
      <ReaderTopBar
        {...args}
        onAction={(action) => {
          args.onAction(action);
          if (action === 'bookmark') updateArgs({ bookmarked: !args.bookmarked });
          if (isReaderPanel(action)) updateArgs({ open: args.open === action ? undefined : action });
        }}
      />
    );
  },
} satisfies Meta<typeof ReaderTopBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Reading: Story = {};
export const HighlightsOpen: Story = { args: { open: 'highlights' } };
export const Bookmarked: Story = { args: { bookmarked: true } };
export const FullScreen: Story = { args: { fullScreen: true } };
