import type { ReactNode } from 'react';

interface Props {
  readonly title: string;
  readonly children: ReactNode;
}

export const Group = ({ title, children }: Props) => (
  <section className="mt-8 first:mt-0">
    <h3 className="pb-1.5 text-caption text-ink-3">{title}</h3>
    {children}
  </section>
);
