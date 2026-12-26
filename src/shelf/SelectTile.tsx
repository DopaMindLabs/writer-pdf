import { ButtonBase } from '@dopamindlabs/writer-ui/Button';
import { Icon } from '@dopamindlabs/writer-ui/icon';
import { cn } from '@dopamindlabs/writer-ui/cn';
import { FOCUS_RING } from '@/ui/focusRing';
import { Cover } from './Cover';
import { readingStatus } from './readingStatus';
import type { ShelfPdf } from './shelf.types';

export interface SelectTileProps {
  pdf: ShelfPdf;
  selected: boolean;
  onToggle: () => void;
}

export const SelectTile = ({ pdf, selected, onToggle }: SelectTileProps) => (
  <ButtonBase
    aria-pressed={selected}
    className={`block w-full min-w-0 cursor-pointer self-start text-left ${FOCUS_RING}`}
    onClick={onToggle}
  >
    <span className={cn('relative block', selected && 'outline-2 outline-offset-2 outline-ink')}>
      <Cover picture={pdf.picture} />
      <span
        aria-hidden="true"
        className={cn(
          'absolute right-0 bottom-0 flex size-6 items-center justify-center border',
          selected ? 'border-ink bg-ink text-paper' : 'border-ink-3 bg-paper',
        )}
      >
        {selected ? <Icon icon="complete" size={16} strokeWidth={1.5} /> : null}
      </span>
    </span>
    <span className="mt-2.5 block font-serif text-[15px] leading-5 text-balance text-ink">
      {pdf.title}
    </span>
    <span className="block text-xs text-ink-3">{readingStatus(pdf)}</span>
  </ButtonBase>
);
