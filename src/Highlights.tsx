import { type Book, controller, marksFor } from './library';
import { useConnection } from '@dopamindlabs/writer-pdf/zotero-ui';
import { useState } from 'react';
import { tone } from '@/reading/colours';
import { HighlightList } from '@/reading/HighlightList';
import { MarkEditor } from './reading/MarkEditor';

export const Highlights = ({ book, go }: { readonly book: Book; readonly go?: (n: number) => void }) => {
  const { client } = useConnection(controller);
  const marks = marksFor(book);
  const [id, select] = useState('');
  const current = marks.find((m) => m.id === id) ?? marks.at(-1);
  const source = book.paper.source;
  const editable =
    current &&
    (!current.remoteKey ||
      (source.kind === 'zotero' &&
        client?.permissions.write &&
        client.account === source.account &&
        book.paper.records.some((i) => i.key === current.remoteKey && !i.annotationIsExternal)));
  const highlights = marks.map((m) => ({
    id: m.id,
    text: m.quote || m.kind,
    page: m.page,
    colour: tone(m.color),
    note: m.note,
  }));
  return (
    <div>
      <HighlightList
        highlights={highlights}
        onOpen={(key) => {
          select(key);
          const mark = marks.find((m) => m.id === key);
          if (mark) go?.(mark.page);
        }}
      />
      {current && editable && book.paper.state === 'active' && (
        <MarkEditor key={current.id} book={book} mark={current} />
      )}
    </div>
  );
};
