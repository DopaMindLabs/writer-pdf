import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { LIBRARY } from '@/stories/samples/samplePreferences';
import { LibrarySettings } from './LibrarySettings';

const meta = {
  title: 'Settings/Library and backup',
  component: LibrarySettings,
  args: {
    value: LIBRARY,
    onChange: fn(),
    onDeleteAll: fn(),
    facts: {
      contents: '12 PDFs and 64 highlights',
      size: '318 MB',
      folder: 'Documents, PDF backup',
      lastBackup: 'Sunday, 18:02',
      onChangeFolder: fn(),
      onBackUp: fn(),
      onBringBack: fn(),
    },
  },
  decorators: [
    (Story) => (
      <div className="w-150 max-w-full">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Held initial={args.value}>
      {(value, onChange) => <LibrarySettings {...args} value={value} onChange={onChange} />}
    </Held>
  ),
} satisfies Meta<typeof LibrarySettings>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
