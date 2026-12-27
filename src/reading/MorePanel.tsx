import { LabelledField } from '@/ui/LabelledField';
import { TextArea } from '@dopamindlabs/writer-ui/TextArea';
import { Button } from '@/ui/Button';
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
      <Button
        className="my-1 mr-1.5"
        onClick={() => {
          v.toggle(!v.text);
          hide();
        }}
      >
        {v.text ? 'Show PDF' : 'Text only'}
      </Button>
      <Button
        className="my-1 mr-1.5"
        onClick={() => {
          focus.set('start');
          hide();
        }}
      >
        Focus
      </Button>
      <LabelledField label="Private notes">
        <TextArea
          rows={2}
          className="mt-1 text-field leading-6"
          defaultValue={book.privateNote}
          onBlur={(e) => {
            const privateNote = e.target.value;
            props.tools.run(() => editBook(book.paper.id, (b) => ({ ...b, privateNote })));
          }}
        />
      </LabelledField>
      <PaperDetails paper={book.paper} controller={controller} />
    </>
  );
};
