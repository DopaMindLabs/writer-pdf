import { useState } from 'react';
import type { AddPdfProps } from './addPdf.types.js';
import { Group } from './Group.js';
import { ParentChoice } from './ParentChoice.js';
import { Problem } from './Problem.js';
import { ZoteroBrowser } from './ZoteroBrowser.js';
import type { useUpload } from './useUpload.js';

interface Props extends Pick<AddPdfProps, 'client' | 'scope' | 'papers' | 'onLink'> {
  readonly draft: ReturnType<typeof useUpload>;
  readonly allowed: boolean;
  /** The file was added from a paper, so it belongs to that paper. */
  readonly fixed: boolean;
}

export const ZoteroPlace = ({ draft, allowed, fixed, ...browser }: Props) => {
  const { parent, choose, title, name, started } = draft;
  const [picking, pick] = useState(false);
  const toggle = () => {
    pick(!picking);
  };
  return (
    <>
      <ParentChoice
        parent={parent}
        title={title}
        onTitle={name}
        onPick={fixed || started ? undefined : toggle}
      />
      {picking && (
        <Group title="Which paper is this?">
          <ZoteroBrowser
            {...browser}
            onParent={(entry) => {
              choose(entry);
              pick(false);
            }}
          />
        </Group>
      )}
      {!allowed && <Problem message="This app may not add files to Zotero" />}
    </>
  );
};
