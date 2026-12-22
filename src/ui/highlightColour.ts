export const HIGHLIGHT_COLOURS = ['yellow', 'blue', 'green', 'pink', 'ash'] as const;
export type HighlightColour = (typeof HIGHLIGHT_COLOURS)[number];

export interface NamedColour {
  id: string;
  colour: HighlightColour;
  name: string;
}

/** The starting names. People can rename each one. */
export const DEFAULT_COLOUR_NAMES: readonly NamedColour[] = [
  { id: 'idea', colour: 'yellow', name: 'Key idea' },
  { id: 'method', colour: 'blue', name: 'Method' },
  { id: 'evidence', colour: 'green', name: 'Evidence' },
  { id: 'question', colour: 'pink', name: 'Question' },
  { id: 'cite', colour: 'ash', name: 'To cite' },
];

export const HIGHLIGHT_FILL: Record<HighlightColour, string> = {
  yellow: 'bg-swatch-yellow',
  blue: 'bg-swatch-blue',
  green: 'bg-swatch-green',
  pink: 'bg-swatch-pink',
  ash: 'bg-swatch-ash',
};

export const HIGHLIGHT_EDGE: Record<HighlightColour, string> = {
  yellow: 'border-edge-yellow',
  blue: 'border-edge-blue',
  green: 'border-edge-green',
  pink: 'border-edge-pink',
  ash: 'border-edge-ash',
};
