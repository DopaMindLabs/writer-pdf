import { useState } from 'react';
import type { AddPdfProps } from './addPdf.types.js';
import { Action } from './Action.js';
import { KeepWhere } from './KeepWhere.js';
import { Problem } from './Problem.js';
import { ZoteroPlace } from './ZoteroPlace.js';
import { useTask } from './useTask.js';
import { useUpload } from './useUpload.js';

export const AddPdf = (props: AddPdfProps) => {
  const { client, file, onLocal, cancel } = props;
  const [chosen, keep] = useState(false);
  const { run, error, busy } = useTask();
  const draft = useUpload(props);
  const local = onLocal !== undefined && chosen;
  const allowed = client.permissions.write && client.permissions.files;
  const ready = local || (allowed && Boolean(draft.parent ?? draft.title.trim()));
  const save = draft.started ? 'Try again' : 'Save to Zotero';
  return (
    <section className="zotero mb-6 border border-rule bg-paper" aria-label="Add a PDF">
      <h2 className="border-b border-rule px-5 py-3 text-heading break-words text-ink">
        {file.name}
      </h2>
      <fieldset disabled={busy}>
        <div className="p-5">
          {onLocal && <KeepWhere account={client.account} local={local} onLocal={keep} />}
          {!local && (
            <ZoteroPlace {...props} draft={draft} allowed={allowed} fixed={Boolean(props.parent)} />
          )}
          <Problem message={error} />
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-rule px-5 py-3">
          {busy && (
            <p role="status" className="mr-auto text-control text-ink-2">
              Saving…
            </p>
          )}
          <Action onClick={cancel}>Cancel</Action>
          <Action
            kind="primary"
            disabled={!ready}
            onClick={() => {
              run(local ? onLocal : draft.upload);
            }}
          >
            {local ? 'Keep local' : save}
          </Action>
        </div>
      </fieldset>
    </section>
  );
};
