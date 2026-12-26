import { ButtonBase } from '@dopamindlabs/writer-ui/Button';
import type { Book } from '@/library';
import type { CellProps } from './screen.types';
import { Button } from '@/ui/Button';
import { PdfTile } from '@/shelf/PdfTile';
import { tile } from './bookTile';

export const BookPreview = ({
  book: b,
  simple,
  show,
  open,
}: {
  readonly book: Book;
  readonly simple: boolean;
  readonly show: () => void;
  readonly open: CellProps['open'];
}) =>
  simple ? (
    <div className="flex items-center justify-between border-b border-rule py-3">
      <ButtonBase
        className="text-left font-serif"
        onClick={() => {
          open(b);
        }}
      >
        {b.paper.title}
      </ButtonBase>
      <Button onClick={show}>More</Button>
    </div>
  ) : (
    <PdfTile
      pdf={tile(b)}
      onOpen={() => {
        open(b);
      }}
      onMenu={show}
    />
  );
