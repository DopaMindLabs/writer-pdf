import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { LibraryIcon } from '@dopamindlabs/writer-ui';
import { SideNavItem } from './SideNavItem';

const meta = {
  title: 'Parts/Side list item',
  component: SideNavItem,
  args: { icon: LibraryIcon, label: 'All PDFs', count: 12, current: false, onSelect: fn() },
  decorators: [
    (Story) => (
      <div className="w-56 bg-paper-2 py-2">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SideNavItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = {};
export const Current: Story = { args: { current: true } };
export const NoCount: Story = { args: { count: undefined } };
