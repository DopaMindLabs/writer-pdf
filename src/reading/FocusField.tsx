import type { ReactNode } from 'react';

export const FocusField = ({ title, children }: { title: string; children: ReactNode }) => (
  <div>
    <p className="mb-2 text-caption text-ink-3">{title}</p>
    {children}
  </div>
);
