const clamp = (percent: number) => Math.min(75, Math.max(25, Math.round(percent)));

export const CompareDivider = ({ width, resize }: { readonly width: number; readonly resize: (n: number) => void }) => (
  <div
    role="separator"
    aria-label="Resize readers"
    aria-orientation="vertical"
    aria-valuenow={width}
    aria-valuemin={25}
    aria-valuemax={75}
    tabIndex={0}
    className="w-2 cursor-col-resize touch-none bg-rule"
    onPointerDown={(e) => {
      e.currentTarget.setPointerCapture(e.pointerId);
    }}
    onPointerMove={(e) => {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) resize(clamp((100 * e.clientX) / window.innerWidth));
    }}
    onKeyDown={(e) => {
      if (e.key === 'ArrowRight') resize(clamp(width + 5));
      if (e.key === 'ArrowLeft') resize(clamp(width - 5));
    }}
  />
);
