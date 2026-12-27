import { Icon } from '@dopamindlabs/writer-ui/icon';
import { Download } from '@dopamindlabs/writer-ui/icons';

export const DropCover = () => (
  <svg viewBox="0 0 120 164" className="bg-page-white text-page-ink" fill="currentColor">
    <text x="60" y="46" textAnchor="middle" className="font-serif text-sm">
      Drop a PDF here
    </text>
    <Icon icon={Download} x={30} y={58} size={60} strokeWidth={2} nonScalingStroke />
    <path d="M15 133h90m-90 6h90m-90 6h58" className="stroke-cover-line" />
  </svg>
);
