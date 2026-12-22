import type { ContentsEntry, FindResult, PageHighlight } from '@/reading/reading.types';

export const SAMPLE_HIGHLIGHTS: readonly PageHighlight[] = [
  {
    id: 'a',
    page: 12,
    colour: 'yellow',
    text: 'A dynamic system is one whose state changes over time according to a fixed rule.',
  },
  {
    id: 'b',
    page: 12,
    colour: 'green',
    text: 'Second, the rule itself may depend on history',
    note: 'Ask Tuesday: does the treadmill count as history?',
  },
  {
    id: 'c',
    page: 12,
    colour: 'blue',
    text: 'A model of this kind has to run for some time before its output can be compared with data',
    note: 'Use this for why my model needs a warm-up window.',
  },
  {
    id: 'd',
    page: 13,
    colour: 'ash',
    text: 'The change is sudden even though the strength rises smoothly.',
  },
  {
    id: 'e',
    page: 27,
    colour: 'pink',
    text: 'An attractor can be a single state, a cycle, or something that never quite repeats.',
  },
];

export const SAMPLE_CONTENTS: readonly ContentsEntry[] = [
  { title: '1 Why time matters', page: 1, level: 0 },
  { title: '1.1 A short history', page: 3, level: 1 },
  { title: '1.2 Two ways to describe change', page: 5, level: 1 },
  { title: '2 States and rules', page: 8, level: 0 },
  { title: '2.1 What a state is', page: 9, level: 1 },
  { title: '2.2 Rules that do not change', page: 10, level: 1 },
  { title: '2.3 Trajectories of change', page: 12, level: 1 },
  { title: '2.4 Coupled systems', page: 13, level: 1 },
  { title: '3 Reaching and walking', page: 19, level: 0 },
  { title: 'References', page: 52, level: 0 },
];

export const SAMPLE_RESULTS: readonly FindResult[] = [
  { id: '1', page: 12, text: '…draws in nearby trajectories is called an attractor.' },
  { id: '2', page: 12, text: 'The pendulum has an attractor for every full turn…' },
  { id: '3', page: 13, text: '…its attractors need not belong to either part…' },
  { id: '4', page: 20, text: 'The target acts as an attractor for the hand.' },
];
