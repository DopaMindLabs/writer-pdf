export const Status = ({
  status,
  onRetry,
}: {
  status: 'error' | 'loading';
  onRetry?: () => void;
}) => {
  return status === 'error' ? (
    <p role="alert">
      Unable to read PDF.<button onClick={onRetry}>Retry</button>
    </p>
  ) : (
    <p role="status">Loading PDF…</p>
  );
};
