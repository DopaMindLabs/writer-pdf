import { z } from 'zod';
import { markSchema, type Mark, type Item, type Box } from '@dopamindlabs/writer-pdf/library';

export interface PageFrame {
  view: number[];
  rotation: number;
  label?: string;
}
const bounds = z.tuple([z.number(), z.number(), z.number(), z.number()]);
type Point = [number, number];
const rotate = (x: number, y: number, degrees: number): Point => {
  switch ((degrees + 360) % 360) {
    case 0:
      return [x, y];
    case 90:
      return [1 - y, x];
    case 180:
      return [1 - x, 1 - y];
    case 270:
      return [y, 1 - x];
    default:
      throw new Error('Invalid PDF rotation');
  }
};
const transform = (frame: PageFrame, inverse: boolean) => {
  const [l, b, r, t] = bounds.parse(frame.view);
  if (r <= l || t <= b) throw new Error('Invalid page box');
  return (x: number, y: number): Point => {
    if (inverse) return rotate((x - l) / (r - l), (t - y) / (t - b), frame.rotation);
    const [u, v] = rotate(x, y, -frame.rotation);
    return [l + u * (r - l), t - v * (t - b)];
  };
};
const ordered = ([x, y]: Point, [u, v]: Point) => [Math.min(x, u), Math.min(y, v), Math.max(x, u), Math.max(y, v)];
const pdfRect = (box: Box, frame: PageFrame) => {
  const point = transform(frame, false);
  return ordered(point(box.x, box.y), point(box.x + box.w, box.y + box.h));
};
const precise = (n: number) => Math.round(n * 1e8) / 1e8;
const screenRect = (rect: number[], frame: PageFrame): Box => {
  const [left, bottom, right, top] = bounds.parse(rect);
  const point = transform(frame, true);
  const [x, y, r, b] = ordered(point(left, bottom), point(right, top));
  return { x: precise(x), y: precise(y), w: precise(r - x), h: precise(b - y) };
};
const pathsFor = (paths: number[][], convert: (x: number, y: number) => Point) =>
  paths.map((path) => {
    if (path.length % 2) throw new Error('Invalid stroke');
    const points: number[] = [];
    for (let i = 0; i < path.length; i += 2) points.push(...convert(path[i], path[i + 1]));
    return points;
  });
const coordinates = (mark: Mark, frame: PageFrame, pageIndex: number) =>
  mark.kind === 'ink'
    ? { pageIndex, paths: pathsFor(mark.paths ?? [], transform(frame, false)), width: mark.width ?? 2 }
    : { pageIndex, rects: mark.rects.map((r) => pdfRect(r, frame)) };
export const markToItem = (mark: Mark, frame: PageFrame, parentItem: string) => {
  if (mark.kind === 'strikethrough') return null;
  const pageIndex = mark.page - 1;
  const position = coordinates(mark, frame, pageIndex);
  const y = Math.floor((mark.rects[0]?.y ?? 0) * Math.abs(frame.view[3] - frame.view[1]));
  return {
    itemType: 'annotation',
    parentItem,
    annotationType: mark.kind,
    annotationColor: mark.color,
    annotationComment: mark.note ?? '',
    annotationPageLabel: frame.label ?? String(mark.page),
    annotationPosition: JSON.stringify(position),
    annotationSortIndex: String(pageIndex).padStart(5, '0') + '|000000|' + String(y).padStart(5, '0'),
    ...(mark.kind === 'highlight' || mark.kind === 'underline' ? { annotationText: mark.quote } : {}),
    tags: mark.tags?.map((tag) => ({ tag })) ?? [],
  };
};
const positionSchema = z.object({
  pageIndex: z.int().nonnegative(),
  rects: z.array(bounds).optional(),
  paths: z.array(z.array(z.number())).optional(),
  width: z.number().optional(),
});
export const positionOf = (item: Item) => positionSchema.parse(JSON.parse(item.annotationPosition ?? '{}'));
export const itemToMark = (item: Item, frame: PageFrame): Mark => {
  const pos = positionOf(item);
  return markSchema.parse({
    id: item.key,
    remoteKey: item.key,
    kind: item.annotationType,
    page: pos.pageIndex + 1,
    rects: pos.rects?.map((r) => screenRect(r, frame)) ?? [],
    color: item.annotationColor ?? '#ffd400',
    note: item.annotationComment,
    quote: item.annotationText ?? '',
    createdAt: Date.parse(item.dateAdded ?? '') || 0,
    tags: item.tags?.map((t) => t.tag),
    paths: pos.paths ? pathsFor(pos.paths, transform(frame, true)) : undefined,
    width: pos.width,
  });
};
