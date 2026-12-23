import { useState } from 'react';
import {
  openAttachment,
  uploadPlan,
  uploadPdf,
  createReference,
  newItemKey,
  type Client,
  type UploadPlan,
} from '@dopamindlabs/writer-pdf/zotero';
import type { Item, Paper } from '@dopamindlabs/writer-pdf/library';
import { ZoteroBrowser } from './ZoteroBrowser.js';
import { useTask } from './hooks.js';

interface Props {
  file: File;
  client: Client;
  scope: string;
  papers: Paper[];
  parent?: Item;
  onLink: (paper: Paper) => Promise<void>;
  onLocal?: () => Promise<void>;
  cancel: () => void;
}
interface Draft {
  parent?: Item;
  choose: (item: Item) => void;
  title: string;
  plan?: UploadPlan;
  remember: (plan: UploadPlan) => void;
}
const useUpload = (props: Props, { parent, choose, title, plan, remember }: Draft) => {
  const { client, file, scope, papers, onLink } = props;
  const [key] = useState(newItemKey);
  const upload = async () => {
    const draft = plan ?? (await uploadPlan(file, parent?.key));
    const duplicate = papers.find(
      (p) => p.source.kind === 'zotero' && p.source.account === client.account && p.source.fingerprint === draft.md5,
    );
    if (duplicate) throw new Error('Already linked to ' + duplicate.title + '. Open or restore that paper.');
    if (!draft.parentItem) {
      const ref = await createReference(client, 'journalArticle', { title }, key);
      draft.parentItem = ref.key;
      choose(ref);
    }
    remember(draft);
    const item = await uploadPdf(client, file, draft);
    await onLink(await openAttachment(client, item, scope));
  };
  return upload;
};
const Parent = ({ parent, title, name }: { parent?: Item; title: string; name: (s: string) => void }) =>
  parent ? (
    <p>Attach to {parent.title}</p>
  ) : (
    <label>
      New reference title
      <input
        value={title}
        onChange={(e) => {
          name(e.target.value);
        }}
      />
    </label>
  );
const Local = ({ run, onLocal }: { run: ReturnType<typeof useTask>['run']; onLocal: () => Promise<void> }) => (
  <button
    type="button"
    onClick={() => {
      run(onLocal);
    }}
  >
    Keep local
  </button>
);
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
        {onLocal && <Local run={run} onLocal={onLocal} />}
        <Parent {...{ parent, title, name }} />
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
