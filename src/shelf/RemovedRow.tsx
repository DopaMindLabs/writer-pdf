import { Trash2 } from 'lucide-react';
import { Button } from '@/ui/Button';
import { IconButton } from '@/ui/IconButton';
import { Cover } from './Cover';
import { pagesAndHighlights } from './readingStatus';
import type { RemovedPdf } from './shelf.types';

export interface RemovedRowProps {
  pdf: RemovedPdf;
  onPutBack: () => void;
  onDelete: () => void;
}

export const RemovedRow = ({ pdf, onPutBack, onDelete }: RemovedRowProps) => (
  <li className="flex items-center gap-5 border-t border-rule-s py-4 first:border-t-0">
    <span className="w-14 shrink-0">
      <Cover picture={pdf.picture} />
    </span>
    <span className="min-w-0 flex-1">
      <span className="block truncate font-serif text-[17px] leading-6 text-ink">{pdf.title}</span>
      <span className="block text-xs text-ink-3">{pagesAndHighlights(pdf)}</span>
    </span>
    <span className="w-24 text-xs text-ink-3">
      {pdf.daysLeft === 1 ? '1 day left' : `${String(pdf.daysLeft)} days left`}
    </span>
    <Button aria-label={`Put back “${pdf.title}”`} onClick={onPutBack}>
      Put back
    </Button>
    <IconButton label={`Delete “${pdf.title}” for good`} icon={Trash2} onClick={onDelete} />
  </li>
);
