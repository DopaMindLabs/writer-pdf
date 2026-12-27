import type { ResearchController } from '@dopamindlabs/writer-pdf/zotero';
import type { useTask } from './useTask.js';
import { ActionButton } from './ActionButton.js';
import { Row } from './Row.js';

export const DesktopOptions = ({
  controller,
  run,
}: {
  readonly controller: Pick<ResearchController, 'connect'>;
  readonly run: ReturnType<typeof useTask>['run'];
}) => (
  <Row label="Zotero Desktop" note="Uses the Zotero app on this computer. Works offline.">
    <ActionButton
      onClick={() => {
        run(() => controller.connect({ mode: 'desktop' }));
      }}
    >
      Use Zotero Desktop
    </ActionButton>
  </Row>
);
