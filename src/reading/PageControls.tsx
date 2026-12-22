import { ChevronDown, ChevronUp, Minus, MoveHorizontal, Plus } from 'lucide-react';
import { FOCUS_RING } from '@/ui/focusRing';
import { IconButton } from '@/ui/IconButton';
import { ToolbarDivider } from '@/ui/ToolbarDivider';

export interface PageControlsProps {
  page: number;
  pages: number;
  /** In per cent. */
  zoom: number;
  onPageChange: (page: number) => void;
  onGoToPage: () => void;
  onZoomChange: (zoom: number) => void;
  onFitWidth: () => void;
}

const ZOOM_STEP = 10;
const ZOOM_MIN = 50;
const ZOOM_MAX = 300;
const NUMBER = `h-7 cursor-pointer whitespace-nowrap px-1.5 text-center text-xs text-ink-3 hover:text-ink ${FOCUS_RING}`;

export const PageControls = (props: PageControlsProps) => {
  const { page, pages, zoom, onPageChange, onZoomChange } = props;
  const place = `${String(page)} of ${String(pages)}`;
  const percent = `${String(zoom)}%`;
  const zoomBy = (step: number) => () => {
    onZoomChange(Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, zoom + step)));
  };
  const turn = (step: number) => () => {
    onPageChange(page + step);
  };
  return (
    <div
      role="group"
      aria-label="Page and zoom"
      className="inline-flex items-center gap-0.5 border border-rule bg-paper p-1"
    >
      <IconButton label="Previous page" icon={ChevronUp} disabled={page <= 1} onClick={turn(-1)} />
      <button
        type="button"
        aria-label={`Page ${place}, go to page`}
        className={NUMBER}
        onClick={props.onGoToPage}
      >
        {place}
      </button>
      <IconButton label="Next page" icon={ChevronDown} disabled={page >= pages} onClick={turn(1)} />
      <ToolbarDivider />
      <IconButton
        label="Zoom out"
        icon={Minus}
        disabled={zoom <= ZOOM_MIN}
        onClick={zoomBy(-ZOOM_STEP)}
      />
      <button
        type="button"
        aria-label={`${percent}, back to 100%`}
        className={`${NUMBER} w-10 px-0`}
        onClick={() => {
          onZoomChange(100);
        }}
      >
        {percent}
      </button>
      <IconButton
        label="Zoom in"
        icon={Plus}
        disabled={zoom >= ZOOM_MAX}
        onClick={zoomBy(ZOOM_STEP)}
      />
      <IconButton label="Fit width" icon={MoveHorizontal} onClick={props.onFitWidth} />
    </div>
  );
};
