import { ToolbarSeparator } from '@dopamindlabs/writer-ui/ToolbarSeparator';

export const ToolbarDivider = ({ upright = true }: { upright?: boolean }) =>
  upright ? (
    <ToolbarSeparator />
  ) : (
    <span aria-hidden="true" className="my-1.5 h-px w-4 shrink-0 bg-rule" />
  );
