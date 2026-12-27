import type { Paper } from '@dopamindlabs/writer-pdf/library';
import type { Props, Change } from './paperDetails.types.js';
import { useQueue } from './useQueue.js';
import { useTask } from './useTask.js';
import { ActionButton } from './ActionButton.js';
import { ChangeList } from './ChangeList.js';
import { EditReference } from './EditReference.js';
import { ReferenceFacts } from './ReferenceFacts.js';
import { ErrorMessage } from './ErrorMessage.js';
import { queueEdit, type Client } from '@dopamindlabs/writer-pdf/zotero';
import { Recovery } from './Recovery.js';
import { Notes } from './Notes.js';
import { PaperStatus } from './PaperStatus.js';

const accountClient = (client: Client | undefined, account: string) =>
  client?.account === account ? client : undefined;

const canDownload = (active: boolean, only?: boolean) => active && !only;

const accessFor = (client: Client | undefined, paper: Paper, waiting: boolean) => {
  const disabled = waiting || !client?.permissions.write || paper.state !== 'active';
  return { disabled, notes: !disabled && client.permissions.notes };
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
    <section className="zotero flex flex-col gap-4" aria-label="Saved research">
      <h3 className="text-heading break-words text-ink">{paper.title}</h3>
      {reference && <ReferenceFacts item={reference} />}
      <PaperStatus paper={paper} client={active} />
      {download && canDownload(!!active, source.referenceOnly) && (
        <ActionButton
          className="self-start"
          onClick={() => {
            run(download);
          }}
        >
          Download PDF
        </ActionButton>
      )}
      <ErrorMessage message={queueError && `Could not read what is waiting for Zotero. ${queueError}`} />
      <ErrorMessage message={error} />
      {ops && ops.length > 0 && (
        <fieldset disabled={disabled}>
          <ChangeList ops={ops} change={change} />
        </fieldset>
      )}
      {reference && (
        <EditReference
          key={reference.key + String(reference.version)}
          item={reference}
          client={active}
          disabled={disabled}
          save={(patch) => {
            change((s) => queueEdit(s, reference.key, patch));
          }}
        />
      )}
      <div className="mt-4">
        <Notes {...{ paper, change }} enabled={notes} />
      </div>
      {paper.trash.length > 0 && (
        <fieldset disabled={disabled} className="mt-4">
          <Recovery {...{ change, paper }} />
        </fieldset>
      )}
    </section>
  );
};
