import { createRoot } from 'react-dom/client';
import { PasswordDialog } from './PasswordDialog';

/** Keep the document password in memory and mask entry even when a file is opened from a batch. */
export const requestPassword = () =>
  new Promise<string | undefined>((resolve) => {
    const host = document.createElement('div');
    document.body.append(host);
    const root = createRoot(host);
    const answer = (password?: string) => {
      root.unmount();
      host.remove();
      resolve(password);
    };
    root.render(<PasswordDialog onAnswer={answer} />);
  });
