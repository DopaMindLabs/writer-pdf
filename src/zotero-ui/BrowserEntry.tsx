import type { Item } from '@dopamindlabs/writer-pdf/library';
import type { Props } from './browser.types.js';
import { useTask } from './useTask.js';
import { openAttachment, openReference, children } from '@dopamindlabs/writer-pdf/zotero';
import { useState } from 'react';

const isPdf = (item: Item) => item.itemType === 'attachment' && item.contentType === 'application/pdf';

const linkAction = (props: Props, busy: boolean, run: ReturnType<typeof useTask>['run']) => {
  const { client, scope, onLink, papers } = props;
  const action = (item: Item) => {
    const added = papers.some(
      (p) =>
        p.state === 'active' &&
        p.scope === scope &&
        p.source.kind === 'zotero' &&
        p.source.account === client.account &&
        p.source.attachmentKey === item.key,
    );
    const link = async () => onLink(await (isPdf(item) ? openAttachment : openReference)(client, item, scope));
    return (
      <button
        key={item.key}
        type="button"
        disabled={added || busy}
        onClick={() => {
          run(link);
        }}
      >
        {added ? 'Linked' : 'Link'} {isPdf(item) ? (item.filename ?? item.title) : 'reference only'}
      </button>
    );
  };
  return action;
};

export const BrowserEntry = ({ entry, props }: { readonly entry: Item; readonly props: Props }) => {
  const { client, onParent } = props;
  const [files, setFiles] = useState<Item[]>();
  const { run, busy, error } = useTask();
  const load = async () => {
    setFiles((await children(client, entry.key)).filter(isPdf));
  };
  const action = linkAction(props, busy, run);
  const authors = entry.creators?.map((c) => c.name ?? c.lastName).join(', ');
  return (
    <li>
      <strong>{entry.title ?? entry.filename}</strong> {authors} {entry.date}
      {isPdf(entry) ? (
        action(entry)
      ) : (
        <>
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              run(load);
            }}
          >
            Show attachments
          </button>
          {onParent && (
            <button
              type="button"
              onClick={() => {
                onParent(entry);
              }}
            >
              Attach here
            </button>
          )}
          {files && (
            <div>
              {!files.length && 'No PDF files'}
              {files.map(action)}
              {action(entry)}
            </div>
          )}
        </>
      )}
      {error && <p role="alert">{error}</p>}
    </li>
  );
};
