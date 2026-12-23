import { useCallback, useEffect, useState } from 'react';
import { ensurePdfWorker } from '@dopamindlabs/writer-pdf/worker';
import { usePdfDocument } from './usePdfDocument.js';

export interface PdfLoad {
  status: 'loading' | 'error' | 'ready';
  file: { data: Uint8Array } | null;
  onLoadSuccess: (pages: number) => void;
  onLoadError: () => void;
  retry: () => void;
}

/**
 * The document load lifecycle: bytes (via `usePdfDocument`), worker setup, and a
 * document-level parse error separate from the byte-read error. `retry`
 * re-copies the retained bytes and re-parses. Kept apart from the viewport's
 * page/zoom state so each concern changes for one reason.
 *
 * @param onLoaded called with the page count on a successful parse.
 */
export const usePdfLoad = (
  blob: Blob,
  onLoaded: (pages: number) => void,
): PdfLoad => {
  const { state, reload } = usePdfDocument(blob);
  const file = state.status === 'ready' ? state.file : null;
  const [failedFile, setFailedFile] = useState<PdfLoad['file']>(null);

  useEffect(() => {
    ensurePdfWorker();
  }, []);

  const onLoadSuccess = useCallback(
    (pages: number) => {
      onLoaded(pages);
      setFailedFile(null);
    },
    [onLoaded],
  );

  const onLoadError = useCallback(() => {
    setFailedFile(file);
  }, [file]);

  const retry = useCallback(() => {
    setFailedFile(null);
    reload();
  }, [reload]);

  const status: PdfLoad['status'] =
    state.status === 'error' || (file !== null && file === failedFile)
      ? 'error'
      : state.status === 'ready'
        ? 'ready'
        : 'loading';

  return {
    status,
    file,
    onLoadSuccess,
    onLoadError,
    retry,
  };
};
