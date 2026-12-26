import type { Item } from '@dopamindlabs/writer-pdf/library';
import type { Props } from './browser.types.js';
import { useTask } from './useTask.js';
import { openAttachment, openReference, children } from '@dopamindlabs/writer-pdf/zotero';
import { useState } from 'react';
import { EntryAction } from './EntryAction.js';
import { FileChoice } from './FileChoice.js';
import { InLibrary } from './InLibrary.js';
import { Problem } from './Problem.js';
import { shortNames } from './people.js';
import { inLibrary, isLinked, isPdf } from './linked.js';

export const BrowserEntry = ({ entry, props }: { readonly entry: Item; readonly props: Props }) => {
  const { client, scope, onLink, onParent } = props;
  const [files, setFiles] = useState<Item[]>();
  const { run, busy, error } = useTask();
  const add = (item: Item) => {
    run(async () =>
      onLink(await (isPdf(item) ? openAttachment : openReference)(client, item, scope)),
    );
  };
  const load = () => {
    run(async () => {
      setFiles((await children(client, entry.key)).filter(isPdf));
    });
  };
  const choices = files?.concat(entry).map((item) => ({
    item,
    name: isPdf(item) ? (item.filename ?? item.title ?? 'PDF') : 'Without a PDF',
    added: isLinked(item, props),
  }));
  return (
    <li className="border-b border-rule-s py-3">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <div className="min-w-40 flex-1">
          <p className="line-clamp-2 text-card-title text-ink">{entry.title ?? entry.filename}</p>
          <p className="text-caption text-ink-3">{shortNames(entry.creators)}</p>
        </div>
        <span className="text-control text-ink-2">{entry.date}</span>
        {!onParent && !isPdf(entry) && inLibrary(entry, props) && <InLibrary />}
        <EntryAction {...{ entry, props, busy }} onAdd={add} onFiles={load} />
      </div>
      {files?.length === 0 && (
        <p className="mt-2 text-control text-ink-2">No PDF in Zotero for this paper.</p>
      )}
      {choices && (
        <fieldset disabled={busy}>
          <FileChoice choices={choices} onAdd={add} />
        </fieldset>
      )}
      <Problem message={error} />
    </li>
  );
};
