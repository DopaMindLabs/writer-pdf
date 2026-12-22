export interface TaperSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

const WIDTH = 200;
const MIDDLE = 12;
const halfHeight = (x: number) => 1 + (8 * x) / WIDTH;
const wedge = (x: number) => {
  const start = halfHeight(0);
  const end = halfHeight(x);
  const points = [
    [0, MIDDLE - start],
    [x, MIDDLE - end],
    [x, MIDDLE + end],
    [0, MIDDLE + start],
  ];
  return points.map((point) => point.join()).join(' ');
};

/** A thin-to-thick slider. The native range input stays on top for keyboard and touch. */
export const TaperSlider = ({ label, value, min, max, onChange }: TaperSliderProps) => {
  const x = ((value - min) / (max - min)) * WIDTH;
  const handle = Math.min(Math.max(x - 5, 0), WIDTH - 10);
  return (
    <span className="relative block h-6 w-50">
      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        value={value}
        className="peer absolute inset-0 z-10 m-0 size-full cursor-pointer opacity-0"
        onChange={(event) => {
          onChange(event.target.valueAsNumber);
        }}
      />
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${String(WIDTH)} 24`}
        className="block size-full overflow-visible peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink"
      >
        <polygon points={wedge(WIDTH)} className="fill-track" />
        <polygon points={wedge(x)} className="fill-ink" />
        <rect x={handle + 0.5} y={2.5} width={9} height={19} className="fill-paper stroke-ink" />
      </svg>
    </span>
  );
};
