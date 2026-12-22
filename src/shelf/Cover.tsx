import type { ReactNode } from 'react';

export interface CoverProps {
  picture: ReactNode;
  /** Share read, from 0 to 100. The line hides at both ends. */
  percent?: number;
}

export const Cover = ({ picture, percent = 0 }: CoverProps) => (
  <span
    aria-hidden="true"
    className="relative block aspect-120/164 w-full overflow-hidden bg-page-white outline outline-rule *:block *:size-full"
  >
    {picture}
    {percent > 0 && percent < 100 ? (
      <span
        className="absolute bottom-0 left-0 h-[3px]! bg-page-ink"
        style={{ width: `${String(percent)}%` }}
      />
    ) : null}
  </span>
);
