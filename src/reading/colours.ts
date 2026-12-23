import { HIGHLIGHT_COLOURS, type HighlightColour } from '@/ui/highlightColour';
export const hex: Record<HighlightColour, string> = {
  yellow: '#ffd400',
  blue: '#2ea8e5',
  green: '#5fb236',
  pink: '#ff8cbe',
  ash: '#af72fa',
};
export const tone = (color: string) => HIGHLIGHT_COLOURS.find((k) => hex[k] === color) ?? 'yellow';
