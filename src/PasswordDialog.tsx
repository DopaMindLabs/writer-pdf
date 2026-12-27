import { useId } from 'react';
import { TextField } from '@dopamindlabs/writer-ui/TextField';
import { Button } from '@/ui/Button';
import { LabelledField } from '@/ui/LabelledField';

export const PasswordDialog = ({
  onAnswer,
}: {
  readonly onAnswer: (password?: string) => void;
}) => {
  const id = useId();
  return (
    <dialog
      aria-labelledby={id}
      ref={(el) => {
        el?.showModal();
      }}
      onClose={() => {
        onAnswer();
      }}
      className="m-auto w-100 border border-rule bg-paper px-6 py-5 text-ink shadow-popover backdrop:bg-black/25"
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const password = new FormData(event.currentTarget).get('password');
          if (typeof password === 'string') onAnswer(password);
        }}
      >
        <h2 id={id} className="title-message">
          This PDF needs a password
        </h2>
        <p className="mt-2.5 text-control leading-5 text-ink-2">
          The password stays on this device.
        </p>
        <LabelledField label="Password">
          <TextField
            name="password"
            type="password"
            autoComplete="off"
            required
            autoFocus
            className="h-8"
          />
        </LabelledField>
        <div className="flex justify-end gap-2.5 pt-2.5">
          <Button
            type="button"
            onClick={() => {
              onAnswer();
            }}
          >
            Cancel
          </Button>
          <Button type="submit" kind="primary">
            Open
          </Button>
        </div>
      </form>
    </dialog>
  );
};
