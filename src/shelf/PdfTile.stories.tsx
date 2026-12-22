import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SAMPLE_PDFS } from '@/stories/samples/sampleLibrary';
import { MenuList } from '@/ui/MenuList';
import { PDF_MENU } from './pdfMenu';
import { PdfTile } from './PdfTile';

const meta = {
  title: 'Library/PDF tile',
  component: PdfTile,
  args: { pdf: SAMPLE_PDFS[0], onOpen: fn(), onMenu: fn() },
  render: (args) => (
    <div className="w-40">
      <PdfTile {...args} />
    </div>
  ),
} satisfies Meta<typeof PdfTile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Reading: Story = {};
export const NotStarted: Story = { args: { pdf: SAMPLE_PDFS[3] } };
export const Finished: Story = { args: { pdf: SAMPLE_PDFS[7] } };
export const Scanned: Story = { args: { pdf: SAMPLE_PDFS[5] } };
export const MenuOpen: Story = {
  args: { menu: <MenuList label="Dynamic systems theory" groups={PDF_MENU} onSelect={fn()} /> },
  render: (args) => (
    <div className="min-h-64 w-40">
      <PdfTile {...args} />
    </div>
  ),
  decorators: [
    (Story) => (
      <div className="mr-60">
        <Story />
      </div>
    ),
  ],
};
