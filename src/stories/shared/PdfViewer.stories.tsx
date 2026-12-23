import type { Meta, StoryObj } from '@storybook/react-vite';
import { PdfPreview } from './PdfPreview';

const meta = {
  title: 'Shared with Writer/PDF viewer',
  component: PdfPreview,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof PdfPreview>;

export default meta;
type Story = StoryObj<typeof meta>;
export const ChooseFile: Story = {};
