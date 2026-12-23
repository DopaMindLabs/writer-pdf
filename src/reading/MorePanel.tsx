import type { Reading } from './reader.types';
import { editBook, controller } from '@/library';
import { PaperDetails } from '@dopamindlabs/writer-pdf/zotero-ui';

export const MorePanel = (props: Reading) => {
  const { book, view: v, focus } = props;
  const hide = () => {
    v.show(undefined);
  };
  return (
    <>
      {props.beside}
      <button
        onClick={() => {
          v.toggle(!v.text);
          hide();
        }}
      >
        {v.text ? 'Show PDF' : 'Text only'}
      </button>
      <button
        onClick={() => {
          focus.set('start');
          hide();
        }}
      >
        Focus
      </button>
      <label>
        Private notes
        <textarea
          defaultValue={book.privateNote}
          onBlur={(e) => {
            const privateNote = e.target.value;
            props.tools.run(() => editBook(book.paper.id, (b) => ({ ...b, privateNote })));
          }}
        />
      </label>
      <PaperDetails paper={book.paper} controller={controller} />
    </>
  );
};
