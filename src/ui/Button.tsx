import { Button as WriterButton, type ButtonProps as WriterButtonProps } from '@dopamindlabs/writer-ui/Button';
import { cn } from '@dopamindlabs/writer-ui/cn';
import { Icon, type IconName } from '@dopamindlabs/writer-ui/icon';
import { FOCUS_RING } from './focusRing';
import type { ControlSize } from './ui.types';

export interface ButtonProps extends Omit<WriterButtonProps, 'asChild' | 'size'> {
  kind?: 'primary' | 'secondary';
  size?: ControlSize;
  icon?: IconName;
}

export const Button = ({
  kind = 'secondary',
  size = 'compact',
  icon,
  className,
  children,
  ...rest
}: ButtonProps) => (
  <WriterButton
    kind={kind}
    className={cn(
      'shrink-0 cursor-pointer tracking-normal focus-visible:ring-0',
      size === 'touch' ? 'h-11' : 'h-8',
      kind === 'secondary' && 'border-rule bg-paper',
      FOCUS_RING,
      className,
    )}
    {...rest}
  >
    {icon && <Icon icon={icon} size={14} strokeWidth={1.5} />}
    {children}
  </WriterButton>
);
