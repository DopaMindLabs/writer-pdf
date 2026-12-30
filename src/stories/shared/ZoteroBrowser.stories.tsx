import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ZoteroBrowser } from '@dopamindlabs/writer-pdf/zotero-ui';
import type { Client } from '@dopamindlabs/writer-pdf/zotero';
import { linkedPapers, sampleClient } from './zoteroLibrary';

interface Args {
  readonly client: Client;
}

const offline: Client = {
  ...sampleClient(),
  request: () => Promise.reject(new Error('This example is offline.')),
};
const empty: Client = { ...sampleClient(), request: () => Promise.resolve(Response.json([])) };

const meta = {
  title: 'Shared with Writer/Zotero papers',
  args: { client: sampleClient() },
  argTypes: { client: { control: false } },
  render: function Render({ client }) {
    const [papers, set] = useState(linkedPapers);
    return (
      <div className="w-180 max-w-full">
        <ZoteroBrowser
          client={client}
          scope="personal"
          papers={papers}
          onLink={async (paper) => {
            set([...papers, paper]);
          }}
        />
      </div>
    );
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Papers: Story = {};
export const Empty: Story = { args: { client: empty } };
export const Offline: Story = { args: { client: offline } };
