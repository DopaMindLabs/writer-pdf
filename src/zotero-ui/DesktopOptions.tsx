import type { ResearchController } from '@dopamindlabs/writer-pdf/zotero';
import type { useTask } from './useTask.js';

export const DesktopOptions = ({
  controller,
  run,
}: {
  readonly controller: Pick<ResearchController, 'connect'>;
  readonly run: ReturnType<typeof useTask>['run'];
}) => (
  <>
    <p>Open Zotero and enable the local API in Advanced settings. Edits require Zotero 10 or later.</p>
    <button
      type="button"
      onClick={() => {
        run(() => controller.connect({ mode: 'desktop' }));
      }}
    >
      Use Zotero Desktop
    </button>
    <button
      type="button"
      onClick={() => {
        run(() => controller.connect({ mode: 'desktop', authorise: true }));
      }}
    >
      Request desktop write access
    </button>
  </>
);
