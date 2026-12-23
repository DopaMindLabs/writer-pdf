import type { Props } from './connection.types.js';

export const DesktopAccess = ({ controller }: Pick<Props, 'controller'>) => (
  <button
    type="button"
    onClick={() => {
      void controller.connect({ mode: 'desktop', authorise: true });
    }}
  >
    Authorise desktop edits
  </button>
);
