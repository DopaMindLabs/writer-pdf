import type { useTask } from './useTask.js';

export const KeepLocal = ({
  run,
  onLocal,
}: {
  readonly run: ReturnType<typeof useTask>['run'];
  readonly onLocal: () => Promise<void>;
}) => (
  <button
    type="button"
    onClick={() => {
      run(onLocal);
    }}
  >
    Keep local
  </button>
);
