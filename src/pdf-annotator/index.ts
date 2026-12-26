export type {
  PdfRect,
  AnnotationKind,
  SelectionCapture,
  AnnotatorAnnotation,
  PdfSelectionCapture,
} from './core/types.js';
export {
  rectToNormalized,
  normalizedToPixels,
  clientRectsToNormalized,
  buildSelectionCapture,
} from './core/geometry.js';
export { resolveSelectionPage } from './core/selection.js';
export { useTextSelection } from './useTextSelection.js';
export { useAnnotator } from './useAnnotator.js';
export type { Annotator, AnnotatorCallbacks } from './useAnnotator.js';
export { AnnotationLayer } from './AnnotationLayer.js';
export { AnnotationMark } from './AnnotationMark.js';
export { swatchRecipe, borderRecipe } from './swatchRecipe.js';
export { AnnotationList } from './AnnotationList.js';
export type { AnnotationListProps } from './AnnotationList.js';
export { SelectionStrip } from './SelectionStrip.js';
export type { SelectionStripProps } from './SelectionStrip.js';
export { computeStripPosition } from './computeStripPosition.js';
export type { StripPosition } from './computeStripPosition.js';
export type { StripColor, SelectionStripLabels } from './stripLabels.js';
export { SelectionStripNoteEditor } from './SelectionStripNoteEditor.js';
export type { SelectionStripNoteEditorProps } from './SelectionStripNoteEditor.js';
export * from './core/rectSplit.js';
