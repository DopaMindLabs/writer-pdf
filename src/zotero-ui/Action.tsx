import { Button, type ButtonProps } from '@dopamindlabs/writer-ui/Button';
import { cn } from '@dopamindlabs/writer-ui/cn';

export type ActionProps = Omit<ButtonProps, 'size'>;

export const Action = ({ kind = 'secondary', className, ...rest }: ActionProps) => (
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
