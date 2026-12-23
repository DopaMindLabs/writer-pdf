import { useEffect, useState } from 'react';
import type { PageFrame } from '@dopamindlabs/writer-pdf/zotero';
import type { ReadingPreferences } from '@/settings/settings.types';

export const useLayout = (frame: PageFrame, look: ReadingPreferences) => {
  const [size, measure] = useState({ width: 0, height: 0 });
  const [manual, override] = useState<number | 'width'>();
  const mode = manual ?? look.zoom;
  const rotated = frame.rotation % 180 !== 0;
  const w = Math.abs(frame.view[2] - frame.view[0]);
  const h = Math.abs(frame.view[3] - frame.view[1]);
  const margin = look.trimMargins ? 0 : 32;
  const available = look.movement === 'two' ? (size.width - margin - 16) / 2 : size.width - margin;
  const ratio = available / (rotated ? h : w);
  const fitted = mode === 'page' ? Math.min(ratio, (size.height - margin) / (rotated ? w : h)) : ratio;
  const auto = mode === 'actual' || !size.width ? 100 : Math.min(300, Math.max(10, Math.floor(fitted * 100)));
  return { zoom: typeof mode === 'number' ? mode : auto, scale: override, measure };
};

export const useMeasure = (
  element: React.RefObject<HTMLElement | null>,
  measure: (size: { width: number; height: number }) => void,
) => {
  useEffect(() => {
    const root = element.current;
    if (!root) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      measure({ width, height });
    });
    observer.observe(root);
    return () => {
      observer.disconnect();
    };
  }, [element, measure]);
};
