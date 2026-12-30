import { inkPoints } from './inkPoints';
import type { Mark } from '@dopamindlabs/writer-pdf/library';

export const InkLines = ({
  marks,
  remove,
  enabled,
}: {
  readonly marks: Mark[];
  readonly remove: (m: Mark) => void;
  readonly enabled: boolean;
}) =>
  marks.map((m) =>
    m.paths?.map((path, i) => (
      <polyline
        key={m.id + String(i)}
        points={inkPoints(path)}
        fill="none"
        stroke={m.color}
        strokeWidth={m.width ?? 2}
        pointerEvents={enabled ? 'stroke' : 'none'}
        onClick={() => {
          remove(m);
        }}
      />
    )),
  );
