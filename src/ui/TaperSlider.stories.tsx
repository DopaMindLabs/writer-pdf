import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { TaperSlider } from './TaperSlider';

const meta = {
  title: 'Parts/Thin to thick slider',
  component: TaperSlider,
  args: { label: 'Text size', min: 12, max: 24, value: 16, onChange: fn() },
  render: (args) => (
    <Held initial={args.value}>
      {(value, onChange) => <TaperSlider {...args} value={value} onChange={onChange} />}
    </Held>
  ),
} satisfies Meta<typeof TaperSlider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Middle: Story = {};
export const Lowest: Story = { args: { value: 12 } };
export const Highest: Story = { args: { value: 24 } };
