import type { AnnotatorAnnotation } from '@dopamindlabs/writer-pdf/annotations';

export const SAMPLE_ANNOTATIONS: AnnotatorAnnotation[] = [
  {
    id: 'a',
    kind: 'highlight',
    page: 12,
    rects: [
      { x: 0.1, y: 0.2, w: 0.78, h: 0.06 },
      { x: 0.1, y: 0.28, w: 0.4, h: 0.06 },
    ],
    quote: 'A dynamic system is one whose state changes over time according to a fixed rule.',
    color: 'yellow',
    createdAt: 1,
  },
  {
    id: 'b',
    kind: 'underline',
    page: 12,
    rects: [{ x: 0.1, y: 0.45, w: 0.6, h: 0.06 }],
    quote: 'Second, the rule itself may depend on history',
    color: 'green',
    note: 'Ask Tuesday: does the treadmill count as history?',
    createdAt: 2,
  },
  {
    id: 'c',
    kind: 'strikethrough',
    page: 13,
    rects: [{ x: 0.1, y: 0.65, w: 0.7, h: 0.06 }],
    quote: 'The change is sudden even though the strength rises smoothly.',
    color: 'pink',
    createdAt: 3,
  },
];
