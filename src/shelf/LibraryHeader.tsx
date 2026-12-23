import type { useShelfScreen } from './useShelfScreen';
import { Button } from '@/ui/Button';
import { LibraryTools } from '@/shelf/LibraryTools';

const labels: Record<string, string> = {
  all: 'All PDFs',
  removed: 'Recently removed',
  reading: 'Reading',
  toRead: 'To read',
  finished: 'Finished',
  highlights: 'Highlights',
};

export const LibraryHeader = ({
  current,
  client,
  browse,
  zotero,
  picker,
  sort,
  alpha,
  layout,
  rows,
  batch,
  multiple,
}: ReturnType<typeof useShelfScreen>) => (
  <div className="mb-6 flex flex-wrap items-center gap-2">
    <h1 className="mr-auto font-serif text-3xl">{labels[current] ?? current.split('/')[1]}</h1>
    {client && (
      <Button
        onClick={() => {
          browse(!zotero);
        }}
      >
        Zotero
      </Button>
    )}
    <Button onClick={picker.directory}>Add folder</Button>
    <LibraryTools
      onSort={() => {
        sort(!alpha);
      }}
      onShowList={() => {
        layout(!rows);
      }}
      onSelectSeveral={() => {
        batch(!multiple);
      }}
    />
  </div>
);
