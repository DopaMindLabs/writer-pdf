import { useEffect } from 'react';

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
