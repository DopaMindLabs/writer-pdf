import { useState } from 'react';
import type { AddPdfProps } from './addPdf.types.js';
import { Group } from './Group.js';
import { ParentChoice } from './ParentChoice.js';
import { ErrorMessage } from './ErrorMessage.js';
import { ZoteroBrowser } from './ZoteroBrowser.js';
import type { useUpload } from './useUpload.js';

interface Props extends Pick<AddPdfProps, 'client' | 'scope' | 'papers' | 'onLink'> {
  readonly draft: ReturnType<typeof useUpload>;
  readonly allowed: boolean;
  readonly parentLocked: boolean;
}

export const ZoteroDestination = ({ draft, allowed, parentLocked, ...browser }: Props) => {
  const { parent, setParent, title, setTitle, started } = draft;
  const [picking, setPicking] = useState(false);
  const toggle = () => {
    setPicking(!picking);
  };
  return (
    <>
      <ParentChoice
        parent={parent}
        title={title}
        onTitle={setTitle}
        onPick={parentLocked || started ? undefined : toggle}
      />
      {picking && (
        <Group title="Which paper is this?">
          <ZoteroBrowser
            {...browser}
            onParent={(entry) => {
              setParent(entry);
              setPicking(false);
            }}
          />
        </Group>
      )}
      {!allowed && <ErrorMessage message="This app may not add files to Zotero" />}
    </>
  );
};
