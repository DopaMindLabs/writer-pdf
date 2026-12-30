import type { Client, ResearchController } from '@dopamindlabs/writer-pdf/zotero';
import type { Paper } from '@dopamindlabs/writer-pdf/library';
import { useConnection } from './useConnection.js';
import { useState } from 'react';
import { AddPdf } from './AddPdf.js';
import { Attach } from './Attach.js';
import { RelinkPdf } from './RelinkPdf.js';

interface Props {
  readonly controller: ResearchController;
  readonly paper: Paper;
}

const canAttach = ({ state, source }: Paper, { permissions }: Client) =>
  state === 'active' &&
  source.kind === 'zotero' &&
  source.referenceOnly &&
  permissions.write &&
  permissions.files;

export const AttachmentActions = ({ controller, paper }: Props) => {
  const { client } = useConnection(controller);
  const [file, set] = useState<File>();
  const source = paper.source;
  if (source.kind !== 'zotero' || client?.account !== source.account) return null;
  const parent = paper.records.find((i) => i.key === source.itemKey);
  const onLink = async (next: Paper) => {
    const target = next.source;
    if (target.kind !== 'zotero' || target.referenceOnly) throw new Error('Select a PDF attachment');
    await controller.relink(paper.id, next);
    set(undefined);
  };
  if (paper.state === 'missing')
    return <RelinkPdf client={client} scope={paper.scope} onLink={onLink} />;
  if (!parent || !canAttach(paper, client)) return null;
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
