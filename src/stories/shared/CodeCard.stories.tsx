import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { useArgs } from 'storybook/preview-api';
import { CodeCard } from '@dopamindlabs/writer-pdf/zotero-ui';

const meta = {
  title: 'Shared with Writer/Zotero code',
  component: CodeCard,
  args: {
    signInUrl: 'https://www.zotero.org',
    code: '',
    checking: false,
    onCode: fn(),
    onPaste: fn(),
    onFinish: fn(),
    onCancel: fn(),
  },
  render: function Render(args) {
    const [, update] = useArgs<typeof args>();
    return (
      <fieldset disabled={args.checking}>
        <CodeCard
          {...args}
          onCode={(code) => {
            update({ code });
          }}
        />
      </fieldset>
    );
  },
} satisfies Meta<typeof CodeCard>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Waiting: Story = {};
export const Typed: Story = { args: { code: '7K4M 92QD' } };
export const Checking: Story = { args: { code: '7K4M 92QD', checking: true } };
