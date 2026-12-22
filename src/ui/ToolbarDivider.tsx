import { clsx } from 'clsx';

export const ToolbarDivider = ({ upright = true }: { upright?: boolean }) => (
  <span
    aria-hidden="true"
    className={clsx('shrink-0 bg-rule', upright ? 'mx-1.5 h-4 w-px' : 'my-1.5 h-px w-4')}
  />
);
