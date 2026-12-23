import { type ReactNode } from 'react';
import { PdfPageView } from './PdfPageView.js';

interface PdfPageColumnProps {
  pageLabel?: (page: number, total: number) => string;
  onlyPage?: number;
  spread?:boolean;
  numPages: number;
  scale: number;
  pageOverlay?: (page: number) => ReactNode;
  onPageElement?: (page: number, el: HTMLElement | null) => void;
}

/**
 * Every page keeps a scroll target. PdfPageView mounts the canvas, text layer
 * and annotations only when that target approaches the reader viewport.
 */
export const PdfPageColumn = ({
  pageLabel,
  onlyPage, spread,
  numPages,
  scale,
  pageOverlay,
  onPageElement,
}: PdfPageColumnProps) => (
  <div
    data-testid="pdf-page-column"
    className={spread?"grid grid-cols-2 items-start gap-4 w-max":"flex flex-col items-center gap-4"}
  >
    {(onlyPage
      ? [onlyPage]
      : Array.from({ length: numPages }, (_, i) => i + 1)
    ).map((page) => (
      <PdfPageView
        key={page}
        pageLabel={pageLabel}
        page={page}
        numPages={numPages}
        scale={scale}
        pageOverlay={pageOverlay}
        onPageElement={onPageElement}
      />
    ))}
  </div>
);
