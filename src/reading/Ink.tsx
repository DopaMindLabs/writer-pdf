import { useState, type PointerEvent } from 'react';
import { AnnotationLayer, type AnnotatorAnnotation } from '@dopamindlabs/writer-pdf/annotations';
import type { Mark } from '@dopamindlabs/writer-pdf/library';
import { tone } from './colours';
import type { MarkingTool } from './reading.types';

interface Props {
  page: number;
  marks: Mark[];
  tool: MarkingTool;
  color: string;
  save: (m: Mark) => void;
  remove: (m: Mark) => void;
  penOnly: boolean;
}
const point = (e: PointerEvent) => {
  const box = e.currentTarget.getBoundingClientRect();
  const clamp = (n: number) => Math.max(0, Math.min(1, n));
  return [clamp((e.clientX - box.left) / box.width), clamp((e.clientY - box.top) / box.height)];
};
const points = (path: number[]) => path.map((v) => String(v * 1000)).join(' ');
const annotation = (m: Mark): AnnotatorAnnotation[] => {
  if (!m.rects.length || m.kind === 'ink' || m.kind === 'image') return [];
  const kind = m.kind === 'underline' || m.kind === 'strikethrough' ? m.kind : 'highlight';
  return [{ ...m, kind, color: tone(m.color) }];
};
const InkLines = ({ marks, remove, enabled }: { marks: Mark[]; remove: (m: Mark) => void; enabled: boolean }) =>
  marks.map((m) =>
    m.paths?.map((path, i) => (
      <polyline
        key={m.id + String(i)}
        points={points(path)}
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
const finish = (props: Props, path: number[]) => {
  const [x, y] = path;
  const w = Math.abs(x - path[path.length - 2]),
    h = Math.abs(y - path[path.length - 1]);
  const base = { id: crypto.randomUUID(), page: props.page, createdAt: Date.now(), color: props.color, quote: '' };
  if (props.tool === 'pen' && path.length > 3) props.save({ ...base, kind: 'ink', width: 2, paths: [path], rects: [] });
  if (props.tool === 'box' && w > 0.001 && h > 0.001)
    props.save({
      ...base,
      kind: 'image',
      rects: [
        {
          x: Math.min(x, path[path.length - 2]),
          y: Math.min(y, path[path.length - 1]),
          w,
          h,
        },
      ],
    });
};
const drawing = (tool: MarkingTool) => tool === 'pen' || tool === 'box' || tool === 'eraser';
const ImageMarks = ({ marks }: { marks: Mark[] }) => (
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
export const Ink = (props: Props) => {
  const [path, set] = useState<number[]>([]);
  const marks = props.marks.filter((m) => m.page === props.page);
  const { tool, remove, page, color, penOnly } = props;
  const start = (e: PointerEvent) => {
    if (tool === 'eraser' || (penOnly && e.pointerType === 'touch')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    set(point(e));
  };
  return (
    <>
      <AnnotationLayer annotations={marks.flatMap(annotation)} page={page} getMarkLabel={(m) => m.quote} />
      <svg
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-0 z-10 size-full"
        style={{ pointerEvents: drawing(tool) ? 'auto' : 'none', touchAction: 'none' }}
        onPointerDown={start}
        onPointerMove={(e) => {
          if (path.length) set(path.concat(point(e)));
        }}
        onPointerUp={(e) => {
          if (path.length) finish(props, path.concat(point(e)));
          set([]);
        }}
        onPointerCancel={() => {
          set([]);
        }}
      >
        <ImageMarks marks={marks} />
        <InkLines marks={marks} remove={remove} enabled={tool === 'eraser'} />
        {path.length > 1 && <polyline points={points(path)} stroke={color} fill="none" strokeWidth="2" />}
        {tool === 'eraser' &&
          marks.map((m) =>
            m.rects.map((r, i) => (
              <rect
                key={m.id + String(i)}
                x={1000 * r.x}
                y={1000 * r.y}
                width={1000 * r.w}
                height={1000 * r.h}
                fill="transparent"
                onClick={() => {
                  remove(m);
                }}
              />
            )),
          )}
      </svg>
    </>
  );
};
