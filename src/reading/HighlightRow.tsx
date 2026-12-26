import { ButtonBase } from '@dopamindlabs/writer-ui/Button';
import { cn } from '@dopamindlabs/writer-ui/cn';
import { HIGHLIGHT_EDGE } from '@/ui/highlightColour';
import type { PageHighlight } from './reading.types';

export interface HighlightRowProps {
  highlight: PageHighlight;
  onOpen: () => void;
}

export const HighlightRow = ({ highlight, onOpen }: HighlightRowProps) => (
  <ButtonBase
    className="block w-full cursor-pointer px-5 py-2.5 text-left hover:bg-paper-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink"
    onClick={onOpen}
  >
    <span className={cn('block border-l-3 pl-3', HIGHLIGHT_EDGE[highlight.colour])}>
      <span className="block font-serif text-sm leading-5 text-ink">{highlight.text}</span>
      {highlight.note ? (
        <span className="mt-1.5 block text-[13px] leading-[19px] text-ink-2">{highlight.note}</span>
      ) : null}
    </span>
  </ButtonBase>
);
