import { useEffect, useState } from 'react';
import DOMPurify from 'dompurify';
import type { Item, Paper } from '@dopamindlabs/writer-pdf/library';
import {
  queueChild,
  queueDelete,
  queueEdit,
  restoreChild,
  resolveConflict,
  type Operation,
  type Research,
  type ResearchController,
} from '@dopamindlabs/writer-pdf/zotero';
import { useConnection, useTask } from './hooks.js';
import { ReferenceForm } from './ReferenceForm.js';

type Change = (update: (state: Research) => Research) => void;
interface Props {
  controller: ResearchController;
  paper: Paper;
  download?: () => Promise<void>;
}
const html = (text: string) =>
  DOMPurify.sanitize(text, {
    ALLOWED_TAGS: [
      'p',
      'span',
      'br',
      'strong',
      'em',
      'b',
      'i',
      'sup',
      'sub',
      'ol',
      'ul',
      'li',
      'blockquote',
      'h1',
      'h2',
      'h3',
      'pre',
      'code',
    ],
    ALLOWED_ATTR: [],
    ALLOW_DATA_ATTR: false,
  });
const ChildNote = ({ item, change }: { item?: Item; change: (note: string | null) => void }) => {
  const [note, set] = useState(item?.note ?? '');
  return (
    <details>
      <summary>{item ? 'Zotero note' : 'Add Zotero note'}</summary>
      {item && <div dangerouslySetInnerHTML={{ __html: html(item.note ?? '') }} />}
      <textarea
        aria-label="Note (HTML)"
        value={note}
        onChange={(e) => {
          set(e.target.value);
        }}
      />
      <button
        type="button"
        disabled={!note.trim()}
        onClick={() => {
          change(html(note));
        }}
      >
        Save note
      </button>
      {item && (
        <button
          type="button"
          onClick={() => {
            if (window.confirm('Delete this note from Zotero? You can recover it for 30 days.')) change(null);
          }}
        >
          Delete note
        </button>
      )}
    </details>
  );
};
const ChangeList = ({ ops, change }: { ops: Operation[]; change: Change }) => (
  <>
    {ops.map((op) => (
      <div key={op.key}>
        {op.conflict === undefined ? (
          'Pending ' + op.action
        ) : (
          <>
            <h4>Conflicting {op.base.itemType}</h4>
            <pre>Mine {JSON.stringify(op.action === 'delete' ? 'Delete' : { ...op.base, ...op.patch }, null, 2)}</pre>
            <pre>Zotero {JSON.stringify(op.conflict, null, 2)}</pre>
            {op.conflict && op.action !== 'create' ? (
              <button
                type="button"
                onClick={() => {
                  change((s) => resolveConflict(s, op.key, 'mine'));
                }}
              >
                Keep mine
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  change((s) => restoreChild(resolveConflict(s, op.key, 'remote'), { ...op.base, ...op.patch }));
                }}
              >
                Save as new
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                change((s) => resolveConflict(s, op.key, 'remote'));
              }}
            >
              {op.conflict ? 'Use Zotero' : 'Keep archived'}
            </button>
          </>
        )}
      </div>
    ))}
  </>
);
const Notes = ({ paper, change, enabled }: { paper: Paper; change: Change; enabled: boolean }) => {
  const source = paper.source;
  if (source.kind !== 'zotero') return null;
  const parentItem = source.itemKey ?? source.attachmentKey;
  const notes = paper.records.filter((i) => i.itemType === 'note');
  return (
    <fieldset disabled={!enabled}>
      {notes.map((item) => (
        <ChildNote
          key={item.key + String(item.version)}
          item={item}
          change={(note) => {
            change((s) => (note === null ? queueDelete(s, item.key, true) : queueEdit(s, item.key, { note })));
          }}
        />
      ))}
      <ChildNote
        key={notes.length}
        change={(note) => {
          if (note) change((s) => queueChild(s, { itemType: 'note', parentItem, note }));
        }}
      />
      {paper.preserved
        ?.filter((i) => i.itemType === 'note')
        .map((i) => (
          <div key={i.key} dangerouslySetInnerHTML={{ __html: html(i.note ?? '') }} />
        ))}
    </fieldset>
  );
};
const Recovery = ({ paper, change }: { paper: Paper; change: Change }) => (
  <details>
    <summary>Deleted notes and marks · 30 days</summary>
    {paper.trash.map(({ record, removedAt }) => (
      <div key={record.key + String(removedAt)}>
        {record.annotationText ?? record.note ?? record.annotationComment}
        <button
          type="button"
          onClick={() => {
            change((s) => restoreChild(s, record));
          }}
        >
          Restore as new
        </button>
      </div>
    ))}
  </details>
);
const accountClient = (client: import('@dopamindlabs/writer-pdf/zotero').Client | undefined, account: string) =>
  client?.account === account ? client : undefined;
const canDownload = (active: boolean, only?: boolean) => active && !only;
const readOnly = (busy: boolean, write: boolean | undefined, paper: Paper) => busy || !write || paper.state !== 'active';
const useQueue = ({ paper, controller }: Props) => {
  const { client, revision } = useConnection(controller);
  const [ops, set] = useState<Operation[]>([]);
  useEffect(() => {
    let live = true;
    void controller.session.vault
      .readQueue(paper.id)
      .then((q) => {
        if (live) set(q);
      })
      .catch(() => {
        if (live) set([]);
      });
    return () => {
      live = false;
    };
  }, [paper.id, controller, revision]);
  return { ops, client };
};
export const PaperDetails = ({ paper, controller, download }: Props) => {
  const { client, ops } = useQueue({ paper, controller });
  const { run, error, busy } = useTask();
  const source = paper.source;
  if (source.kind !== 'zotero') return null;
  const change: Change = (update) => {
    run(() => controller.change(paper.id, update));
  };
  const reference = paper.records.find((i) => i.key === source.itemKey);
  const active = accountClient(client, source.account);
  const disabled = readOnly(busy, active?.permissions.write, paper);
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
      <fieldset disabled={disabled}>
        <ChangeList ops={ops} change={change} />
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
      <Notes {...{ paper, change }} enabled={!disabled && Boolean(active?.permissions.notes)} />
      {error && <p role="alert">{error}</p>}
    </section>
  );
};
