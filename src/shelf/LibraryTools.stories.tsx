import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { LibraryTools } from './LibraryTools';

const meta = {
  title: 'Library/Tools',
  component: LibraryTools,
  args: { onSort: fn(), onShowList: fn(), onSelectSeveral: fn() },
} satisfies Meta<typeof LibraryTools>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
