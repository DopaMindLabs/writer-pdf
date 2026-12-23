import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { ZoteroSettings } from '@dopamindlabs/writer-pdf/zotero-ui';
import type { ConnectionState } from '@dopamindlabs/writer-pdf/zotero';
import { exampleClient } from './zoteroFixtures';

interface Args {
  readonly connected: boolean;
  readonly write: boolean;
  readonly pending: number;
  readonly disconnecting: boolean;
}

const meta = {
  title: 'Shared with Writer/Zotero settings',
  args: { connected: true, write: true, pending: 2, disconnecting: false },
  render: function Render(args) {
    const [, update] = useArgs<Args>();
    const state: ConnectionState = {
      busy: args.disconnecting,
      disconnecting: args.disconnecting,
      pending: args.pending,
      revision: 0,
      client: args.connected && !args.disconnecting ? exampleClient(args.write) : undefined,
    };
    return (
      <div className="max-w-md">
        <ZoteroSettings
          endpoint="http://localhost/api/zotero"
          controller={{
            subscribe: () => () => {},
            status: () => state,
            sync: async () => {
              update({ pending: 0 });
            },
            connect: async () => {
              update({ connected: true });
            },
            disconnect: async () => {
              update({ connected: false });
            },
          }}
        />
      </div>
    );
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Pending: Story = {};
export const ReadOnly: Story = { args: { write: false, pending: 0 } };
export const Disconnecting: Story = { args: { disconnecting: true } };
export const Disconnected: Story = { args: { connected: false } };
