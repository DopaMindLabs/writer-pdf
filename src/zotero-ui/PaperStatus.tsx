import type { Paper } from '@dopamindlabs/writer-pdf/library';
import type { Client } from '@dopamindlabs/writer-pdf/zotero';
import { Notice } from './Notice.js';

export const PaperStatus = ({
  paper,
  client,
}: {
  readonly paper: Paper;
  readonly client?: Client;
}) => {
  if (paper.state === 'missing')
    return (
      <Notice
        icon="warning"
        title="The PDF is gone from Zotero"
        text="Your saved highlights and notes are here."
      />
    );
  if (!client)
    return (
      <Notice
        icon="offline"
        title="Its Zotero account isn’t connected"
        text="Connect that account again to send changes."
      />
    );
  if (!client.permissions.write)
    return (
      <Notice
        icon="readOnly"
        title="This app may only read"
        text="Details and notes can’t be changed from here."
      />
    );
  return null;
};
