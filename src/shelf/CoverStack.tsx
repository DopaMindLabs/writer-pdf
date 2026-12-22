import type { ReactNode } from 'react';
import { Cover } from './Cover';

export interface CoverStackProps {
  left: ReactNode;
  right: ReactNode;
  front: ReactNode;
}

/** Three covers fanned out, for a library with nothing in it. */
export const CoverStack = ({ left, right, front }: CoverStackProps) => (
  <div aria-hidden="true" className="relative h-44 w-53.5">
    <span className="absolute top-4.5 left-0 w-28 -rotate-7">
      <Cover picture={left} />
    </span>
    <span className="absolute top-4.5 right-0 w-28 rotate-6">
      <Cover picture={right} />
    </span>
    <span className="absolute top-0.5 left-[47px] w-30">
      <Cover picture={front} />
    </span>
  </div>
);
