import { useRef, useState } from 'react';
import type { SelectionCapture } from '@dopamindlabs/writer-pdf/annotations';

export const useCapture = () => {
  const latest = useRef<SelectionCapture | undefined>(undefined);
  const [selection, set] = useState<SelectionCapture>();
  const select = (capture?: SelectionCapture) => {
    latest.current = capture;
    set(capture);
  };
  const clear = () => {
    select();
    window.getSelection()?.removeAllRanges();
  };
  const complete = (capture: SelectionCapture) => {
    // A previous save may finish after the reader has selected a different passage.
    if (latest.current === capture) clear();
  };
  return { selection, select, clear, complete };
};
