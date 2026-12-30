import { type Book, changePaper } from '@/library';
import { useTask, ReferenceForm } from '@dopamindlabs/writer-pdf/zotero-ui';

export const LocalDetails = ({ book }: { readonly book: Book }) => {
  const { paper } = book;
  const { run, error } = useTask();
  const record = paper.records.at(0) ?? {
    key: 'LOCALREF',
    itemType: 'journalArticle',
    version: 0,
    title: paper.title,
    publicationTitle: '',
    volume: '',
    issue: '',
    pages: '',
    publisher: '',
    ISBN: '',
  };
  return (
    <details>
      <summary className="py-1.5 text-control">Edit reference</summary>
      <ReferenceForm
        item={record}
        save={(patch) => {
          run(() =>
            changePaper(paper.id, (p) => ({
              ...p,
              title: patch.title ?? p.title,
              records: [{ ...record, ...patch }],
            })),
          );
        }}
      />
      {error && <p role="alert">{error}</p>}
    </details>
  );
};
