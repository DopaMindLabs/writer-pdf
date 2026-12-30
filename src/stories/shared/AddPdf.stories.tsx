import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { AddPdf } from '@dopamindlabs/writer-pdf/zotero-ui';
import { sampleClient, smallSamples } from './zoteroLibrary';

const meta = {
  title: 'Shared with Writer/Zotero add a PDF',
  component: AddPdf,
  args: {
    file: new File(['%PDF-1.7'], 'small-samples_final.pdf', { type: 'application/pdf' }),
    client: sampleClient(),
    scope: 'personal',
    papers: [],
    onLink: fn(async () => undefined),
    onLocal: fn(async () => undefined),
    cancel: fn(),
  },
  argTypes: { client: { control: false }, file: { control: false }, papers: { control: false } },
  decorators: [
    (Story) => (
      <div className="w-168 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AddPdf>;

export default meta;
type Story = StoryObj<typeof meta>;
export const ChooseWhere: Story = {};
export const FromAPaper: Story = { args: { parent: smallSamples, onLocal: undefined } };
export const FilesNotAllowed: Story = { args: { client: sampleClient({ files: false }) } };
