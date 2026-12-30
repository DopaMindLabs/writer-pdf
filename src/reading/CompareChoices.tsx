import { Button } from '@/ui/Button';
import type { Book, OpenBook } from '@/library';

export const CompareChoices = ({
  books,
  opened,
  compare,
}: {
  readonly books: Book[];
  readonly opened: OpenBook;
  readonly compare: (book: Book) => void;
}) => (
  <>
    {books
      .filter((b) => b.paper.state === 'active' && b.paper.id !== opened.id)
      .map((b) => (
        <Button
          className="my-1 mr-1.5 h-auto min-h-8 max-w-full whitespace-normal"
          key={b.paper.id}
          onClick={() => {
            compare(b);
          }}
        >
          Open beside {b.paper.title}
        </Button>
      ))}
  </>
);
