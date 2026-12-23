import { type Book, controller, blobFor } from '@/library';
import { PaperDetails, AttachmentActions } from '@dopamindlabs/writer-pdf/zotero-ui';
import { download } from '@/backup';

export const LinkedDetails = ({ book: { paper } }: { readonly book: Book }) => (
  <>
    <PaperDetails
      controller={controller}
      paper={paper}
      download={async () => {
        download(await blobFor(paper), paper.title + '.pdf');
      }}
    />
    <AttachmentActions controller={controller} paper={paper} />
  </>
);
