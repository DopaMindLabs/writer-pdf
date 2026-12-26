import { HighlightRow } from './HighlightRow';
import type { PageHighlight } from './reading.types';

export interface HighlightListProps {
  /** In page order. */
  highlights: readonly PageHighlight[];
  onOpen: (id: string) => void;
}

export const HighlightList = ({ highlights, onOpen }: HighlightListProps) => {
  const pages = [...new Set(highlights.map((highlight) => highlight.page))];
  return pages.map((page) => (
    <section key={page} className="pt-1.5">
      <h3 className="px-5 py-1 text-caption text-ink-3">{`Page ${String(page)}`}</h3>
      {highlights
        .filter((highlight) => highlight.page === page)
        .map((highlight) => (
          <HighlightRow
            key={highlight.id}
            highlight={highlight}
            onOpen={() => {
              onOpen(highlight.id);
            }}
          />
        ))}
    </section>
  ));
};
