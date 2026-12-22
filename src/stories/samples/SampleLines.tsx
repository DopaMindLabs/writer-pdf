export interface SampleLinesProps {
  x: number;
  y: number;
  width: number;
  count: number;
}

const GAP = 7;

/** Grey bars in place of words. Every sixth is short, like the end of a paragraph. */
export const SampleLines = ({ x, y, width, count }: SampleLinesProps) => (
  <g className="fill-cover-line stroke-none">
    {Array.from({ length: count }, (_, row) => (
      <rect
        key={row}
        x={x}
        y={y + row * GAP}
        width={row % 6 === 5 ? width * 0.55 : width}
        height="1.6"
      />
    ))}
  </g>
);
