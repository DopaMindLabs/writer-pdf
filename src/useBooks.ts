import { useEffect, useState } from 'react';
import { cleanup, controller, listBooks, subscribe, type Book } from './library';
import type { Preferences } from './settings/preferences';

export const useBooks = (prefs: Preferences) => {
  const [books, set] = useState<Book[]>([]);
  useEffect(() => controller.start(), []);
  useEffect(() => {
    let live = true;
    let version = 0;
    const refresh = () => {
      const next = ++version;
      void listBooks()
        .then((list) => {
          if (live && version === next) set(list);
        })
        .catch(() => {
          if (live) window.alert('Could not read the library.');
        });
    };
    const stop = subscribe(refresh);
    refresh();
    return () => {
      stop();
      live = false;
    };
  }, []);
  useEffect(() => {
    const clean = () => {
      void cleanup(Number(prefs.library.keepRemoved) as 7 | 30 | 90);
    };
    clean();
    const timer = setInterval(clean, 3600000);
    return () => {
      clearInterval(timer);
    };
  }, [prefs.library.keepRemoved]);
  return books;
};
