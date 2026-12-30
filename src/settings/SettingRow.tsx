import type { ReactNode } from 'react';

export interface SettingRowProps {
  label: string;
  children: ReactNode;
}

export const SettingRow = ({ label, children }: SettingRowProps) => (
  <div className="flex min-h-13 flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-rule-s py-2 last:border-b-0">
    <span className="text-field text-ink">{label}</span>
    {children}
  </div>
);
