import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextArea } from '@dopamindlabs/writer-ui/TextArea';
import { TextField } from '@dopamindlabs/writer-ui/TextField';
import { LabelledField } from './LabelledField';

const meta = {
  title: 'Parts/Labelled field',
  component: LabelledField,
  args: { label: 'Tags', children: <TextField defaultValue="touch, timing" /> },
  render: (args) => (
    <div className="w-80">
      <LabelledField {...args} />
    </div>
  ),
} satisfies Meta<typeof LabelledField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OneLine: Story = {};
export const MoreLines: Story = {
  args: {
    label: 'Private notes',
    children: (
      <TextArea
        rows={2}
        className="mt-1 text-field leading-6"
        defaultValue="Compare with the 2019 sample."
      />
    ),
  },
};
