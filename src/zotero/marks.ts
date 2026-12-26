import { markSchema, type Item, type Mark, type Paper } from '@dopamindlabs/writer-pdf/library';
import { itemToMark, markToItem, positionOf, type PageFrame } from './geometry.js';
import { queueChild, queueDelete, queueEdit } from './drafts.js';
import type { Research } from './syncPaper.types.js';

const project = (item: Item, frames: readonly PageFrame[]): Mark => {
  let page = 1;
  try {
    page = positionOf(item).pageIndex + 1;
    const frame = frames.at(page - 1);
    if (frame) return itemToMark(item, frame);
  } catch {
    /* Keep the quote readable for new or unsupported position formats. */
  }
  return {
    id: item.key,
    remoteKey: item.key,
    kind: 'note',
    page,
    rects: [],
    quote: item.annotationText ?? '',
    note: item.annotationComment,
    color: item.annotationColor ?? '#ffd400',
    createdAt: Date.parse(item.dateAdded ?? '') || 0,
  };
};
export const projectMarks = (paper: Paper, frames: readonly PageFrame[]) => {
  const items = paper.records.concat(paper.preserved ?? []).filter((i) => i.itemType === 'annotation');
  return [...paper.marks, ...items.map((i) => project(i, frames))].sort(
    (a, b) => a.page - b.page || a.createdAt - b.createdAt,
  );
};
const localMark = (state: Research, mark: Mark): Research => {
  const paper = state.paper;
  const marks = paper.marks.filter((m) => m.id !== mark.id).concat(mark);
  return { ...state, paper: { ...paper, marks } };
};
export const saveMark = (state: Research, input: Mark, frame?: PageFrame): Research => {
  const mark = markSchema.parse(input);
  const source = state.paper.source;
  if (mark.remoteKey)
    return queueEdit(state, mark.remoteKey, {
      annotationComment: mark.note ?? '',
      annotationColor: mark.color,
      tags: (mark.tags ?? []).map((tag) => ({ tag })),
    });
  if (source.kind === 'local' || mark.kind === 'strikethrough' || state.paper.marks.some((m) => m.id === mark.id))
    return localMark(state, mark);
  if (!frame || source.referenceOnly) throw new Error('Open the matching PDF to annotate');
  const item = markToItem(mark, frame, source.attachmentKey);
  return item ? queueChild(state, item) : localMark(state, mark);
};
export const deleteMark = (state: Research, mark: Mark, confirmed = false): Research => {
  if (mark.remoteKey) return queueDelete(state, mark.remoteKey, confirmed);
  const paper = { ...state.paper, marks: state.paper.marks.filter((m) => m.id !== mark.id) };
  return { ...state, paper };
};
export const restoreChild = (state: Research, item: Item) => {
  if (item.annotationIsExternal) throw new Error('Embedded annotation');
  const copy = { ...item };
  delete copy.dateAdded;
  delete copy.dateModified;
  delete copy.deleted;
  return queueChild(state, copy);
};
