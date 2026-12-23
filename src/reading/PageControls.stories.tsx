import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { useArgs } from 'storybook/preview-api';
import { PageControls } from './PageControls';

const meta = {
  title: 'Reading/Page and zoom',
  component: PageControls,
  args: {
    page: 12,
    pages: 55,
    zoom: 106,
    onPageChange: fn(),
    onGoToPage: fn(),
    onZoomChange: fn(),
    onFitWidth: fn(),
  },
  render: function Render(args) {
    const [, update] = useArgs();
    return (
      <PageControls
        {...args}
        onPageChange={(page) => {
          args.onPageChange(page);
          update({ page });
        }}
        onZoomChange={(zoom) => {
          args.onZoomChange(zoom);
          update({ zoom });
        }}
      />
    );
  },
} satisfies Meta<typeof PageControls>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Middle: Story = {};
export const FirstPage: Story = { args: { page: 1 } };
export const LastPage: Story = { args: { page: 55 } };
