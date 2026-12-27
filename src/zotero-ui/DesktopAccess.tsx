import type { Props } from './connection.types.js';
import type { useTask } from './useTask.js';
import { ActionButton } from './ActionButton.js';

interface AccessProps extends Pick<Props, 'controller'> {
  readonly run: ReturnType<typeof useTask>['run'];
}

export const DesktopAccess = ({ controller, run }: AccessProps) => (
  <ActionButton
    onClick={() => {
      run(() => controller.connect({ mode: 'desktop', authorise: true }));
    }}
  >
    Ask to edit
  </ActionButton>
);
