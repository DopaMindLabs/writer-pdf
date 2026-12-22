import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';
import { MessageCard } from './MessageCard';

const meta = {
  title: 'Parts/Message card',
  component: MessageCard,
  args: {
    title: 'Delete “Timing and touch” for good?',
    message: 'Its 14 highlights go too. Your original file stays where it is.',
    actions: (
      <>
        <Button>Keep</Button>
        <Button>Export highlights</Button>
        <Button kind="primary">Delete</Button>
      </>
    ),
  },
} satisfies Meta<typeof MessageCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DeleteForGood: Story = {};
export const DeleteAll: Story = {
  args: {
    title: 'Delete all 3 for good?',
    message: 'Their 23 highlights go too. Your original files stay where they are.',
    actions: (
      <>
        <Button>Keep</Button>
        <Button>Export highlights</Button>
        <Button kind="primary">Delete all</Button>
      </>
    ),
  },
};
export const AlreadyThere: Story = {
  args: {
    title: 'You already have this PDF',
    message: '“Reaching in the dark” is in Thesis reading, with 11 highlights.',
    actions: (
      <>
        <Button>Add a second copy</Button>
        <Button kind="primary">Open mine</Button>
      </>
    ),
  },
};
export const Damaged: Story = {
  args: {
    title: 'This file is damaged',
    message:
      'Part of it is missing, so its pages can’t be shown. Downloading it again usually fixes this.',
    actions: (
      <>
        <Button>Close</Button>
        <Button kind="primary">Choose another</Button>
      </>
    ),
  },
};
export const TooBig: Story = {
  args: {
    title: 'This PDF is too big',
    message: 'It is 148 MB. The limit is 100 MB.',
    actions: (
      <>
        <Button>Close</Button>
        <Button kind="primary">Choose another</Button>
      </>
    ),
  },
};
