import { Icon } from '@dopamindlabs/writer-ui/icon';

export const DropCover = () => (
  <svg viewBox="0 0 120 164" className="bg-page-white text-page-ink" fill="currentColor">
    <text x="60" y="46" textAnchor="middle" className="quote">
      Drop a PDF here
    </text>
    <Icon icon="download" x={30} y={58} size={60} strokeWidth={2} nonScalingStroke />
    <path d="M15 133h90m-90 6h90m-90 6h58" className="stroke-cover-line" />
  </svg>
);
