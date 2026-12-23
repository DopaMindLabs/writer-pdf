import type { Paper } from '@dopamindlabs/writer-pdf/library';
import type { Props, Change } from './paperDetails.types.js';
import { useQueue } from './useQueue.js';
import { useTask } from './useTask.js';
import { ChangeList } from './ChangeList.js';
import { ReferenceForm } from './ReferenceForm.js';
import { queueEdit, type Client } from '@dopamindlabs/writer-pdf/zotero';
import { Recovery } from './Recovery.js';
import { Notes } from './Notes.js';

const accountClient = (client: Client | undefined, account: string) =>
  client?.account === account ? client : undefined;

const canDownload = (active: boolean, only?: boolean) => active && !only;

const accessFor = (client: Client | undefined, paper: Paper, waiting: boolean) => {
  const disabled = waiting || !client?.permissions.write || paper.state !== 'active';
  return { disabled, notes: !disabled && Boolean(client?.permissions.notes) };
};

export const PaperDetails = ({ paper, controller, download }: Props) => {
  const { client, ops, error: queueError } = useQueue({ paper, controller });
  const { run, error, busy } = useTask();
  const source = paper.source;
  if (source.kind !== 'zotero') return null;
  const change: Change = (update) => {
    run(() => controller.change(paper.id, update));
  };
  const reference = paper.records.find((i) => i.key === source.itemKey);
  const active = accountClient(client, source.account);
  const { disabled, notes } = accessFor(active, paper, busy || !ops);
  return (
    <section className="zotero" aria-label="Saved research">
      <h3>{paper.title}</h3>
      {paper.state === 'missing' && <p>PDF unavailable. Your saved highlights and notes are here.</p>}
      {!active && <p>Reconnect the original Zotero account to sync.</p>}
      {download && canDownload(!!active, source.referenceOnly) && (
        <button
          type="button"
          onClick={() => {
            run(download);
          }}
        >
          Download PDF
        </button>
      )}
      {queueError && <p role="alert">Could not read pending edits. {queueError}</p>}
      <fieldset disabled={disabled}>
        <ChangeList ops={ops ?? []} change={change} />
        {reference && (
          <details>
            <summary>Edit reference</summary>
            <ReferenceForm
              key={reference.key + String(reference.version)}
              item={reference}
              client={active}
              save={(patch) => {
                change((s) => queueEdit(s, reference.key, patch));
              }}
            />
          </details>
        )}
        <Recovery {...{ change, paper }} />
      </fieldset>
      <Notes {...{ paper, change }} enabled={notes} />
      {error && <p role="alert">{error}</p>}
    </section>
  );
};
