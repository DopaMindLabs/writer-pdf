import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { ZoteroSettings } from '@dopamindlabs/writer-pdf/zotero-ui';
import type { ConnectionState } from '@dopamindlabs/writer-pdf/zotero';
import { exampleClient } from './zoteroFixtures';

interface Args {
  readonly connected: boolean;
  readonly write: boolean;
  readonly desktop: boolean;
  readonly pending: number;
  readonly disconnecting: boolean;
}

const meta = {
  title: 'Shared with Writer/Zotero settings',
  args: { connected: true, write: true, desktop: false, pending: 2, disconnecting: false },
  render: function Render(args) {
    const [, update] = useArgs<Args>();
    const state: ConnectionState = {
      busy: args.disconnecting,
      disconnecting: args.disconnecting,
      pending: args.pending,
      revision: 0,
      last: new Date().setHours(0, 1, 0, 0),
      client:
        args.connected && !args.disconnecting
          ? { ...exampleClient(args.write), server: args.desktop ? 'local' : 'cloud' }
          : undefined,
    };
    return (
      <div className="w-150 max-w-full">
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
export const Connected: Story = { args: { pending: 0 } };
export const ReadOnly: Story = { args: { write: false, pending: 0 } };
export const DesktopReadOnly: Story = { args: { desktop: true, write: false, pending: 0 } };
export const Disconnecting: Story = { args: { disconnecting: true } };
export const Disconnected: Story = { args: { connected: false } };
