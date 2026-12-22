import type { Meta, StoryObj } from '@storybook/react-vite';
import { SampleMarkedPage } from '@/stories/samples/SampleMarkedPage';
import { SampleCover } from '@/stories/samples/SampleCover';
import { Button } from '@/ui/Button';
import { CoverStack } from './CoverStack';
import { EmptyState } from '@/ui/EmptyState';

const meta = {
  title: 'Library/Nothing here',
  component: EmptyState,
  args: {
    title: 'What are you reading first?',
    picture: (
      <CoverStack
        left={<SampleCover kind="columns" title={['Any', 'paper']} />}
        right={<SampleCover kind="plain" title={['Any', 'book']} colour="navy" />}
        front={<SampleCover kind="article" title={['Drop a', 'PDF here']} />}
      />
    ),
  },
  decorators: [
    (Story) => (
      <div className="flex min-h-120 w-200 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FirstOpen: Story = {
  args: {
    drop: 'ready',
    actions: (
      <>
        <Button kind="primary">Choose a PDF</Button>
        <Button>Choose a folder</Button>
      </>
    ),
  },
};
export const DropToAdd: Story = { args: { title: 'Drop to add 5 PDFs', drop: 'over' } };
export const EveryPdfRemoved: Story = {
  args: {
    title: 'Your library is empty',
    drop: 'ready',
    actions: (
      <>
        <Button kind="primary">Add PDF</Button>
        <Button>See recently removed</Button>
      </>
    ),
  },
};
export const EmptyCollection: Story = {
  args: {
    title: 'Nothing in Chapter 2 yet',
    drop: 'ready',
    actions: (
      <>
        <Button kind="primary">Choose from library</Button>
        <Button>Add PDF</Button>
      </>
    ),
  },
};
export const NoHighlights: Story = {
  args: {
    title: 'No highlights yet',
    picture: <SampleMarkedPage />,
    actions: <Button kind="primary">Continue reading</Button>,
  },
};
export const NothingFound: Story = {
  args: {
    title: 'Nothing for “atractor”',
    picture: null,
    actions: (
      <>
        <Button kind="primary">Search “attractor”</Button>
        <Button>Clear search</Button>
      </>
    ),
  },
};
