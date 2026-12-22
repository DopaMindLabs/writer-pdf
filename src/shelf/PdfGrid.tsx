import type { ReactNode } from 'react';

export const PdfGrid = ({ children }: { children: ReactNode }) => (
  <div className="grid grid-cols-[repeat(auto-fill,minmax(148px,1fr))] gap-x-6 gap-y-6.5">
    {children}
  </div>
);
