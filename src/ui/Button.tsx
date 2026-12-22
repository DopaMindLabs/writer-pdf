import type { ButtonHTMLAttributes } from 'react';
import { clsx } from 'clsx';
import type { LucideIcon } from 'lucide-react';
import { FOCUS_RING } from './focusRing';
import type { ControlSize } from './ui.types';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  kind?: 'primary' | 'secondary';
  size?: ControlSize;
  icon?: LucideIcon;
}

export const Button = ({
  kind = 'secondary',
  size = 'compact',
  icon: Icon,
  className,
  children,
  ...rest
}: ButtonProps) => (
  <button
    type="button"
    className={clsx(
      'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 border px-4 text-[13px] font-medium whitespace-nowrap disabled:cursor-default disabled:opacity-40',
      size === 'touch' ? 'h-11' : 'h-8',
      kind === 'primary' ? 'border-ink bg-ink text-paper' : 'border-rule bg-paper text-ink',
      FOCUS_RING,
      className,
    )}
    {...rest}
  >
    {Icon ? <Icon aria-hidden="true" size={14} strokeWidth={1.5} /> : null}
    {children}
  </button>
);
