import {
  type Client,
  type UploadPlan,
  newItemKey,
  uploadPlan,
  createReference,
  uploadPdf,
  openAttachment,
} from '@dopamindlabs/writer-pdf/zotero';
import type { Paper, Item } from '@dopamindlabs/writer-pdf/library';
import { useState } from 'react';
import { useTask } from './useTask.js';
import { KeepLocal } from './KeepLocal.js';
import { UploadParent } from './UploadParent.js';
import { ZoteroBrowser } from './ZoteroBrowser.js';

interface Props {
  readonly file: File;
  readonly client: Client;
  readonly scope: string;
  readonly papers: Paper[];
  readonly parent?: Item;
  readonly onLink: (paper: Paper) => Promise<void>;
  readonly onLocal?: () => Promise<void>;
  readonly cancel: () => void;
}

interface Draft {
  readonly parent?: Item;
  readonly choose: (item: Item) => void;
  readonly title: string;
  readonly plan?: UploadPlan;
  readonly remember: (plan: UploadPlan) => void;
}

const useUpload = (props: Props, { parent, choose, title, plan, remember }: Draft) => {
  const { client, file, scope, papers, onLink } = props;
  const [key] = useState(newItemKey);
  const upload = async () => {
    let draft = plan ?? (await uploadPlan(file, parent?.key));
    const duplicate = papers.find(
      (p) => p.source.kind === 'zotero' && p.source.account === client.account && p.source.fingerprint === draft.md5,
    );
    if (duplicate) throw new Error('Already linked to ' + duplicate.title + '. Open or restore that paper.');
    if (!draft.parentItem) {
      const ref = await createReference(client, { type: 'journalArticle', fields: { title }, key });
      draft = { ...draft, parentItem: ref.key };
      choose(ref);
    }
    remember(draft);
    const item = await uploadPdf(client, file, draft);
    await onLink(await openAttachment(client, item, scope));
  };
  return upload;
};

export const AddPdf = (props: Props) => {
  const { client, file, scope, papers, onLink, onLocal, cancel } = props;
  const [parent, choose] = useState(props.parent);
  const [picking, pick] = useState(false);
  const [title, name] = useState(file.name.replace(/\.pdf$/i, ''));
  const [plan, remember] = useState<UploadPlan>();
  const { run, error, busy } = useTask();
  const upload = useUpload(props, { parent, choose, title, plan, remember });
  return (
    <section className="zotero" aria-label="Add a PDF">
      <h3>
        {file.name} · Personal library {client.account}
      </h3>
      <fieldset disabled={busy}>
        {onLocal && <KeepLocal run={run} onLocal={onLocal} />}
        <UploadParent {...{ parent, title, name }} />
        {!props.parent && !plan && (
          <button
            type="button"
            onClick={() => {
              pick(!picking);
            }}
          >
            Choose existing reference
          </button>
        )}
        {picking && (
          <ZoteroBrowser
            {...{ client, scope, papers, onLink }}
            onParent={(entry) => {
              choose(entry);
              pick(false);
            }}
          />
        )}
        <button
          type="button"
          disabled={!client.permissions.write || !client.permissions.files || (!parent && !title.trim())}
          onClick={() => {
            run(upload);
          }}
        >
          {plan ? 'Retry upload' : 'Save to Zotero'}
        </button>
        <button type="button" onClick={cancel}>
          Cancel
        </button>
      </fieldset>
      {busy && <p role="status">Saving {file.name}…</p>}
      {error && <p role="alert">{error}</p>}
    </section>
  );
};
