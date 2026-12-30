import type { ReactNode } from 'react';

export interface SettingGroupProps {
  title: string;
  children: ReactNode;
}

export const SettingGroup = ({ title, children }: SettingGroupProps) => (
  <section className="mt-8 first:mt-0">
    <h2 className="pb-1.5 text-caption text-ink-3">{title}</h2>
    {children}
  </section>
);
