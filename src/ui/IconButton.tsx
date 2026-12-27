import type { ButtonHTMLAttributes } from 'react';
import { IconButton as WriterIconButton, type IconName } from '@dopamindlabs/writer-ui/icon';
import { cn } from '@dopamindlabs/writer-ui/cn';
import { FOCUS_RING } from './focusRing';
import type { ControlSize } from './ui.types';

export interface IconButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'aria-label' | 'title'
> {
  label: string;
  icon: IconName;
  /** Set for a button that stays on or off. Leave out for a plain action. */
  pressed?: boolean;
  size?: ControlSize;
}

export const IconButton = ({ pressed, size, className, ...props }: IconButtonProps) => (
  <WriterIconButton
    {...props}
    variant="tool"
    active={pressed}
    className={cn(
      'cursor-pointer focus-visible:ring-0',
      size === 'touch' && '[--hit:2.75rem] [--glyph:1.25rem]',
      FOCUS_RING,
      className,
    )}
  />
);
