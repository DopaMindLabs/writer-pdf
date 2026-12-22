import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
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
  render: (args) => (
    <Held initial={{ page: args.page, zoom: args.zoom }}>
      {(place, setPlace) => (
        <PageControls
          {...args}
          {...place}
          onPageChange={(page) => {
            setPlace({ ...place, page });
          }}
          onZoomChange={(zoom) => {
            setPlace({ ...place, zoom });
          }}
        />
      )}
    </Held>
  ),
} satisfies Meta<typeof PageControls>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Middle: Story = {};
export const FirstPage: Story = { args: { page: 1 } };
export const LastPage: Story = { args: { page: 55 } };
