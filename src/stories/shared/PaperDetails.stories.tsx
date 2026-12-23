import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { PaperDetails } from '@dopamindlabs/writer-pdf/zotero-ui';
import type { ConnectionState, Research } from '@dopamindlabs/writer-pdf/zotero';
import { conflicting, exampleClient, original, pending } from './zoteroFixtures';

interface Args {
  readonly research: Research;
  readonly write: boolean;
  readonly unavailable: boolean;
}

const meta = {
  title: 'Shared with Writer/Zotero paper',
  args: { research: original, write: true, unavailable: false },
  argTypes: { research: { control: false } },
  render: function Render({ research, write, unavailable }) {
    const [, update] = useArgs<Args>();
    const state: ConnectionState = {
      busy: false,
      pending: research.queue.length,
      revision: 0,
      client: exampleClient(write),
    };
    return (
      <div className="max-w-md">
        <PaperDetails
          paper={research.paper}
          controller={{
            subscribe: () => () => {},
            status: () => state,
            readQueue: async () => {
              if (unavailable) throw new Error('Storage unavailable.');
              return research.queue;
            },
            change: async (_id, edit) => {
              const next = edit(research);
              update({ research: next });
              return next.paper;
            },
          }}
        />
      </div>
    );
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Editable: Story = {};
export const ReadOnly: Story = { args: { write: false } };
export const Pending: Story = { args: { research: pending } };
export const Conflict: Story = { args: { research: conflicting } };
export const QueueUnavailable: Story = { args: { unavailable: true } };
