import type { Paper } from '@dopamindlabs/writer-pdf/library';
import type { Client } from '@dopamindlabs/writer-pdf/zotero';
import { CloudOffIcon, LockIcon, WarningIcon } from '@dopamindlabs/writer-ui';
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
        icon={WarningIcon}
        title="The PDF is gone from Zotero"
        text="Your saved highlights and notes are here."
      />
    );
  if (!client)
    return (
      <Notice
        icon={CloudOffIcon}
        title="Its Zotero account isn’t connected"
        text="Connect that account again to send changes."
      />
    );
  if (!client.permissions.write)
    return (
      <Notice
        icon={LockIcon}
        title="This app may only read"
        text="Details and notes can’t be changed from here."
      />
    );
  return null;
};
