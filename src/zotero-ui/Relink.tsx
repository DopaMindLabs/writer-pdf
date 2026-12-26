import { useState } from 'react';
import { Action } from './Action.js';
import { Group } from './Group.js';
import { ZoteroBrowser } from './ZoteroBrowser.js';
import type { Props } from './browser.types.js';

/** The file has gone from Zotero. Point the paper at the same file again. */
export const Relink = (props: Omit<Props, 'onParent' | 'papers'>) => {
  const [pick, show] = useState(false);
  return (
    <div className="zotero mt-4">
      <Action
        onClick={() => {
          show(!pick);
        }}
      >
        Find the PDF again
      </Action>
      {pick && (
        <div className="mt-4">
          <Group title="Choose the same PDF">
            <p className="pb-3 text-control text-ink-2">
              Saved notes and pending changes for the old file stay in your research. They will not
              be sent to a different file.
            </p>
            <ZoteroBrowser {...props} papers={[]} />
          </Group>
        </div>
      )}
    </div>
  );
};
