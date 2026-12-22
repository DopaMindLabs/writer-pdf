import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Held } from '@/stories/Held';
import { SAMPLE_COLLECTIONS, SAMPLE_FILES } from '@/stories/samples/sampleLibrary';
import type { Shelf } from './shelves';
import { AddSeveral } from './AddSeveral';

const meta = {
  title: 'Library/Add several',
  component: AddSeveral,
  args: {
    files: SAMPLE_FILES,
    collections: SAMPLE_COLLECTIONS.map(({ id, name }) => ({ value: id, label: name })),
    collection: 'methods',
    shelf: 'toRead',
    onCollectionChange: fn(),
    onShelfChange: fn(),
    onFix: fn(),
    onLeaveOut: fn(),
    onCancel: fn(),
    onAdd: fn(),
  },
} satisfies Meta<typeof AddSeveral>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TwoNeedAChoice: Story = {
  render: (args) => (
    <Held initial={args.files}>
      {(files, setFiles) => (
        <Held<Shelf> initial={args.shelf}>
          {(shelf, setShelf) => (
            <AddSeveral
              {...args}
              files={files}
              shelf={shelf}
              onShelfChange={setShelf}
              onFix={(id) => {
                setFiles(
                  files.map((file) => (file.id === id ? { ...file, state: 'ready' } : file)),
                );
              }}
              onLeaveOut={(id) => {
                setFiles(files.filter((file) => file.id !== id));
              }}
            />
          )}
        </Held>
      )}
    </Held>
  ),
};
