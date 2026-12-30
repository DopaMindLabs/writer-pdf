import { useSyncExternalStore } from 'react';

const subscribe = (changed: () => void) => {
  document.addEventListener('fullscreenchange', changed);
  return () => {
    document.removeEventListener('fullscreenchange', changed);
  };
};

export const useFullScreen = () =>
  useSyncExternalStore(subscribe, () => document.fullscreenElement !== null);
