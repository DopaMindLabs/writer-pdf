import { useEffect } from 'react';
import { saveBackup } from './backup';
import type { LibraryPreferences } from './settings/settings.types';

// A scheduled download is opt-in. The app can only run it while a visible window is open.
export const useBackups = (schedule: LibraryPreferences['backup'], hasBooks: boolean) => {
  useEffect(() => {
    if (schedule === 'off' || !hasBooks) return;
    const period = (schedule === 'daily' ? 1 : 7) * 86400000;
    let live = true;
    const check = async () => {
      if (!live || document.hidden) return;
      const last = Number(localStorage.getItem('last-backup-ms'));
      if (last && Date.now() - last < period) return;
      await saveBackup();
    };
    const download = () => {
      const task = 'locks' in navigator ? navigator.locks.request('writer-pdf-backup', check) : check();
      void task.catch(() => {
        window.alert('Backup failed. Try Back up now in Library and backup.');
      });
    };
    const timer = setInterval(download, 3600000);
    document.addEventListener('visibilitychange', download);
    download();
    return () => {
      live = false;
      clearInterval(timer);
      document.removeEventListener('visibilitychange', download);
    };
  }, [schedule, hasBooks]);
};
