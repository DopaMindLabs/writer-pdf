import { Checkbox } from '@dopamindlabs/writer-ui/Checkbox';
import { ButtonBase } from '@dopamindlabs/writer-ui/ButtonBase';
import type { CellProps } from './screen.types';
import { MenuList } from '@/ui/MenuList';
import { PDF_MENU } from '@/shelf/pdfMenu';
import { BookPreview } from './BookPreview';
import { marksFor } from '@/library';

export const BookCell = ({
  b,
  state,
  menu,
  toggle,
  multiple,
  selected,
  select,
  rows,
  highlights,
  open,
  action,
}: CellProps) => {
  const id = b.paper.id;
  const show = () => {
    toggle(menu === id ? '' : id);
  };
  const tools =
    menu === id ? (
      <MenuList
        label="Paper actions"
        groups={PDF_MENU}
        onSelect={(key) => {
          action(b, key);
        }}
      />
    ) : null;
  return (
    <article key={id} className="relative min-w-0">
      {multiple && (
        <Checkbox
          aria-label={'Select ' + b.paper.title}
          checked={selected.includes(id)}
          onChange={(e) => {
            select(e.target.checked ? [...selected, id] : selected.filter((s) => s !== id));
          }}
        />
      )}
      <BookPreview book={b} simple={rows || highlights} show={show} open={open} />
      {tools && <div className="absolute top-11 right-0 z-10">{tools}</div>}
      {b.paper.source.kind === 'zotero' && (
        <ButtonBase
          className="text-caption underline"
          onClick={() => {
            state.inspect(id);
          }}
        >
          Zotero · {b.paper.state}
        </ButtonBase>
      )}
      {highlights &&
        marksFor(b).map((m) => (
          <p className="my-2 border-l-2 pl-3" key={m.id}>
            p. {m.page} · {m.quote} {m.note}
          </p>
        ))}
    </article>
  );
};
