import { type Book, editBook } from '@/library';
import { Button } from '@/ui/Button';

export const LibraryBatch = ({
  chosen,
  remove,
  end,
}: {
  readonly chosen: Book[];
  readonly remove: (list: Book[]) => void;
  readonly end: () => void;
}) => {
  const move = async () => {
    const collection = window.prompt('Collection name');
    if (collection === null) return;
    for (const b of chosen) await editBook(b.paper.id, (old) => ({ ...old, collection }));
    end();
  };
  return (
    <div className="flex items-center gap-2 py-4">
      {chosen.length} selected
      <Button
        onClick={() => {
          void move();
        }}
      >
        Move
      </Button>
      <Button
        disabled={!chosen.length}
        onClick={() => {
          remove(chosen);
          end();
        }}
      >
        Remove
      </Button>
      <Button onClick={end}>Done</Button>
    </div>
  );
};
