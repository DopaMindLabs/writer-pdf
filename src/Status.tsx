import { Button } from '@/ui/Button';

export const Status = ({
  status,
  onRetry,
}: {
  status: 'error' | 'loading';
  onRetry?: () => void;
}) => {
  return status === 'error' ? (
    <p role="alert">
      Unable to read PDF. <Button onClick={onRetry}>Retry</Button>
    </p>
  ) : (
    <p role="status">Loading PDF…</p>
  );
};
