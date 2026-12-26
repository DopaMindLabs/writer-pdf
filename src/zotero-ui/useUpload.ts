import { useState } from 'react';
import type { Item } from '@dopamindlabs/writer-pdf/library';
import {
  createReference,
  newItemKey,
  openAttachment,
  uploadPdf,
  uploadPlan,
  type UploadPlan,
} from '@dopamindlabs/writer-pdf/zotero';
import type { AddPdfProps } from './addPdf.types.js';

export const useUpload = ({ client, file, scope, papers, onLink, ...props }: AddPdfProps) => {
  const [key] = useState(newItemKey);
  const [parent, choose] = useState<Item | undefined>(props.parent);
  const [title, name] = useState(file.name.replace(/\.pdf$/i, ''));
  const [plan, remember] = useState<UploadPlan>();
  const upload = async () => {
    let draft = plan ?? (await uploadPlan(file, parent?.key));
    const duplicate = papers.find(
      (p) =>
        p.source.kind === 'zotero' &&
        p.source.account === client.account &&
        p.source.fingerprint === draft.md5,
    );
    if (duplicate)
      throw new Error('Already linked to ' + duplicate.title + '. Open or restore that paper.');
    if (!draft.parentItem) {
      const ref = await createReference(client, { type: 'journalArticle', fields: { title }, key });
      draft = { ...draft, parentItem: ref.key };
      choose(ref);
    }
    remember(draft);
    const item = await uploadPdf(client, file, draft);
    await onLink(await openAttachment(client, item, scope));
  };
  return { parent, choose, title, name, started: Boolean(plan), upload };
};
