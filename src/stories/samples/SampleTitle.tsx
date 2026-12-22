export const SampleTitle = ({ lines, size }: { lines: readonly string[]; size: number }) => (
  <text
    x="12"
    y={16 + size}
    fontSize={size}
    fontWeight="500"
    fill="currentColor"
    className="font-serif"
  >
    {lines.map((line, index) => (
      <tspan key={line} x="12" dy={index ? size * 1.16 : 0}>
        {line}
      </tspan>
    ))}
  </text>
);
