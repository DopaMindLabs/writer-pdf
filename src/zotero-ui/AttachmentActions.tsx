import { useState } from 'react';
import { type ResearchController } from '@dopamindlabs/writer-pdf/zotero';
import type { Paper } from '@dopamindlabs/writer-pdf/library';
import { AddPdf } from './AddPdf.js';
import { ZoteroBrowser } from './ZoteroBrowser.js';
import { useConnection } from './hooks.js';

interface Props {
  controller: ResearchController;
  paper: Paper;
}
const Attach = ({ set }: { set: (file?: File) => void }) => (
  <label>
    Attach PDF
    <input
      type="file"
      accept=".pdf"
      onChange={(e) => {
        set(e.target.files?.[0]);
      }}
    />
  </label>
);
export const AttachmentActions = ({ controller, paper }: Props) => {
  const { client } = useConnection(controller);
  const [file, set] = useState<File>();
  const [pick, show] = useState(false);
  const source = paper.source;
  if (source.kind !== 'zotero' || client?.account !== source.account) return null;
  const parent = paper.records.find((i) => i.key === source.itemKey);
  const onLink = async (next: Paper) => {
    const target = next.source;
    if (target.kind !== 'zotero' || target.referenceOnly) throw new Error('Select a PDF attachment');
    await controller.relink(paper.id, next);
    show(false);
    set(undefined);
  };
  if (paper.state === 'missing')
    return (
      <>
        <button
          type="button"
          onClick={() => {
            show(!pick);
          }}
        >
          Relink matching PDF
        </button>
        {pick && (
          <>
            <p>
              Choose the same PDF. Saved notes and pending changes for the old file stay in your research. They will not
              be sent to a different file.
            </p>
            <ZoteroBrowser client={client} scope={paper.scope} papers={[]} onLink={onLink} />
          </>
        )}
      </>
    );
  if (
    !source.referenceOnly ||
    !parent ||
    paper.state !== 'active' ||
    !client.permissions.write ||
    !client.permissions.files
  )
    return null;
  return file ? (
    <AddPdf
      {...{ file, parent, client, onLink }}
      scope={paper.scope}
      papers={[paper]}
      cancel={() => {
        set(undefined);
      }}
    />
  ) : (
    <Attach set={set} />
  );
};
