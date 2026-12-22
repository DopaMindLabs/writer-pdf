import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { SettingsSide } from './SettingsSide';

const meta = {
  title: 'Settings/Side list',
  component: SettingsSide,
  args: {
    current: 'reading',
    query: '',
    version: '0.1.1',
    onSelect: fn(),
    onSearch: fn(),
    onBack: fn(),
  },
  render: (args) => (
    <Held initial={{ current: args.current, query: args.query }}>
      {(value, setValue) => (
        <div className="flex h-160">
          <SettingsSide
            {...args}
            {...value}
            onSelect={(current) => {
              setValue({ ...value, current });
            }}
            onSearch={(query) => {
              setValue({ ...value, query });
            }}
          />
        </div>
      )}
    </Held>
  ),
} satisfies Meta<typeof SettingsSide>;

export default meta;
type Story = StoryObj<typeof meta>;

export const All: Story = {};
export const Searching: Story = { args: { query: 'pen' } };
