import { useState } from 'react';
import { ActionButton } from './ActionButton.js';
import { Group } from './Group.js';
import { ZoteroBrowser } from './ZoteroBrowser.js';
import type { Props } from './browser.types.js';

export const RelinkPdf = (props: Omit<Props, 'onParent' | 'papers'>) => {
  const [picking, setPicking] = useState(false);
  return (
    <div className="zotero mt-4">
      <ActionButton
        onClick={() => {
          setPicking(!picking);
        }}
      >
        Find the PDF again
      </ActionButton>
      {picking && (
        <div className="mt-4">
          <Group title="Choose the same PDF">
            <p className="pb-3 text-control text-ink-2">
              Notes and changes for the old file stay here. They will not be sent to a different
              file.
            </p>
            <ZoteroBrowser {...props} papers={[]} />
          </Group>
        </div>
      )}
    </div>
  );
};
