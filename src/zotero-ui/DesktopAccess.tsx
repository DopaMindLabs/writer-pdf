import type { Props } from './connection.types.js';

import type { useTask } from './useTask.js';

interface AccessProps extends Pick<Props, 'controller'> {
  readonly run: ReturnType<typeof useTask>['run'];
}

export const DesktopAccess = ({ controller, run }: AccessProps) => (
  <button
    type="button"
    onClick={() => {
      run(() => controller.connect({ mode: 'desktop', authorise: true }));
    }}
  >
    Authorise desktop edits
  </button>
);
