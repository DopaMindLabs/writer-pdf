import type { ButtonHTMLAttributes } from 'react';
import { clsx } from 'clsx';
import type { LucideIcon } from 'lucide-react';
import { FOCUS_RING } from './focusRing';
import type { ControlSize } from './ui.types';

export interface IconButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'aria-label' | 'title'
> {
  label: string;
  icon: LucideIcon;
  /** Set for a button that stays on or off. Leave out for a plain action. */
  pressed?: boolean;
  size?: ControlSize;
}

export const IconButton = ({
  label,
  icon: Icon,
  pressed,
  size = 'compact',
  className,
  ...rest
}: IconButtonProps) => (
  <button
    type="button"
    aria-label={label}
    title={label}
    aria-pressed={pressed}
    className={clsx(
      'inline-flex shrink-0 cursor-pointer items-center justify-center disabled:cursor-default disabled:opacity-40',
      size === 'touch' ? 'size-11' : 'size-7',
      pressed ? 'bg-ink text-paper' : 'text-ink-3 hover:text-ink',
      FOCUS_RING,
      className,
    )}
    {...rest}
  >
    <Icon aria-hidden="true" size={size === 'touch' ? 20 : 16} strokeWidth={1.5} />
  </button>
);
