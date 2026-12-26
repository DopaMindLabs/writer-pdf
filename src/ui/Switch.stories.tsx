import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { SwitchRow } from '@dopamindlabs/writer-ui/SwitchRow';

const meta = {
  title: 'Parts/Switch',
  component: SwitchRow,
  args: { label: 'Show highlights', checked: true, onChange: fn() },
  render: (args) => (
    <Held initial={args.checked}>
      {(checked, onChange) => (
        <div className="w-60 text-control">
          <SwitchRow {...args} checked={checked} onChange={onChange} />
        </div>
      )}
    </Held>
  ),
} satisfies Meta<typeof SwitchRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const On: Story = {};
export const Off: Story = { args: { checked: false } };
