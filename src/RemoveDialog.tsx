import type { RefObject } from 'react';
interface DialogProps {
  dialog: RefObject<HTMLDialogElement | null>;
  name?: string;
  remove: () => void;
}
export const RemoveDialog = ({ dialog, name, remove }: DialogProps) => (
  <dialog ref={dialog} aria-labelledby="remove-title">
    <h2 id="remove-title">Remove {name}?</h2>
    <p>This deletes the local copy and its highlights. The original file stays on disk.</p>
    <form method="dialog">
      <button>Cancel</button>
      <button className="accent" onClick={remove}>
        Remove PDF
      </button>
    </form>
  </dialog>
);
