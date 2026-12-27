import { Button, type ButtonProps } from '@dopamindlabs/writer-ui/Button';
import { cn } from '@dopamindlabs/writer-ui/cn';

type Props = Omit<ButtonProps, 'size'>;

export const ActionButton = ({ kind = 'secondary', className, ...rest }: Props) => (
  <Button
    kind={kind}
    className={cn(
      'h-8 shrink-0 cursor-pointer tracking-normal pointer-coarse:h-11',
      kind === 'secondary' && 'border-rule bg-paper',
      className,
    )}
    {...rest}
  />
);
