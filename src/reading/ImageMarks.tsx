import type { Mark } from '@dopamindlabs/writer-pdf/library';

export const ImageMarks = ({ marks }: { readonly marks: Mark[] }) => (
  <>
    {' '}
    {marks
      .filter((m) => m.kind === 'image')
      .flatMap((m) =>
        m.rects.map((r, i) => (
          <rect
            key={m.id + String(i)}
            x={1000 * r.x}
            y={1000 * r.y}
            width={1000 * r.w}
            height={1000 * r.h}
            stroke={m.color}
            strokeWidth="2"
            fill="none"
          />
        )),
      )}
  </>
);
