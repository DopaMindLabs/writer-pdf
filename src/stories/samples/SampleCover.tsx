import type { ReactNode } from 'react';
import { SampleLines } from './SampleLines';
import { SampleTitle } from './SampleTitle';

export interface SampleCoverProps {
  kind: 'article' | 'columns' | 'plain' | 'form' | 'slides' | 'scan';
  /** Lines of the title. */
  title: readonly string[];
  colour?: 'navy' | 'green';
}

const drawings: Record<SampleCoverProps['kind'], ReactNode> = {
  article: <SampleLines x={12} y={78} width={96} count={11} />,
  columns: (
    <>
      <SampleLines x={12} y={64} width={45} count={14} />
      <SampleLines x={63} y={64} width={45} count={6} />
      <path d="M63.5 109.5h44v26h-44zM67 131l9-14 8 6 8-10 12 14" fill="none" />
    </>
  ),
  plain: <path d="M12 145h22" strokeWidth="1.6" />,
  form: (
    <path
      d="M12.5 60.5h95v12h-95zM12.5 82.5h95v12h-95zM12.5 104.5h95v12h-95zM12.5 126.5h95v12h-95z"
      fill="none"
    />
  ),
  slides: (
    <path
      d="M8.5 92.5h49v28h-49zM62.5 92.5h49v28h-49zM68 114c8-18 16 4 22-8s12 2 16-2"
      fill="none"
    />
  ),
  scan: (
    <path
      d={Array.from(
        { length: 11 },
        (_, row) => `M14 ${String(22 + row * 12)}${'q2 -5 4 0t4 0'.repeat(row % 4 === 3 ? 6 : 11)}`,
      ).join('')}
      fill="none"
    />
  ),
};

const COLOURS = { navy: 'bg-cover-navy', green: 'bg-cover-green' };

/** Stands in for the first page of a real PDF. */
export const SampleCover = ({ kind, title, colour }: SampleCoverProps) => (
  <svg
    viewBox="0 0 120 164"
    className={
      colour
        ? `${COLOURS[colour]} stroke-page-white text-page-white [&_text]:stroke-none`
        : 'bg-page-white stroke-cover-line text-page-ink [&_text]:stroke-none'
    }
  >
    {kind === 'slides' ? (
      <rect x="8" y="16" width="104" height="66" className="fill-page-ink stroke-none" />
    ) : null}
    <g className={kind === 'slides' ? 'translate-x-1 translate-y-3 text-page-white' : undefined}>
      <SampleTitle lines={title} size={colour ? 13 : 11} />
    </g>
    {drawings[kind]}
  </svg>
);
