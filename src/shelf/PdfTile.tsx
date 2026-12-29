import { ButtonBase } from '@dopamindlabs/writer-ui/ButtonBase';
import type { ReactNode } from 'react';
import { EllipsisIcon } from '@dopamindlabs/writer-ui';
import { FOCUS_RING } from '@/ui/focusRing';
import { IconButton } from '@/ui/IconButton';
import { Cover } from './Cover';
import { readingPercent, readingStatus } from './readingStatus';
import type { ShelfPdf } from './shelf.types';

export interface PdfTileProps {
  pdf: ShelfPdf;
  onOpen: () => void;
  onMenu: () => void;
  /** Shown beside the tile while its menu is open. */
  menu?: ReactNode;
}

export const PdfTile = ({ pdf, onOpen, onMenu, menu }: PdfTileProps) => (
  <div className="group relative min-w-0">
    <ButtonBase
      className={`block w-full cursor-pointer text-left ${FOCUS_RING}`}
      onClick={onOpen}
    >
      <Cover picture={pdf.picture} percent={readingPercent(pdf)} />
      <span className="mt-2.5 block title-pdf text-balance text-ink">{pdf.title}</span>
      <span className="block text-caption text-ink-3">{readingStatus(pdf)}</span>
    </ButtonBase>
    <span
      className={`absolute top-2 right-2 flex bg-paper group-focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100 ${menu ? '' : 'opacity-0'}`}
    >
      <IconButton
        label={`More for ${pdf.title}`}
        icon={EllipsisIcon}
        aria-expanded={Boolean(menu)}
        className={menu ? 'bg-ink text-paper enabled:hover:text-paper' : undefined}
        onClick={onMenu}
      />
    </span>
    {menu ? <div className="absolute top-2 left-[calc(100%+4px)] z-10">{menu}</div> : null}
  </div>
);
