import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { PDF_MENU } from '@/shelf/pdfMenu';
import { MenuList } from './MenuList';

const meta = {
  title: 'Parts/Menu',
  component: MenuList,
  args: { label: 'Dynamic systems theory', groups: PDF_MENU, onSelect: fn() },
} satisfies Meta<typeof MenuList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OnePdf: Story = {};
