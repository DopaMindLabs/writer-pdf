import { useId } from 'react';
import { ClipboardPasteIcon, IconButton } from '@dopamindlabs/writer-ui';
import { ActionButton } from './ActionButton.js';
import { Field } from './Field.js';

interface Props {
  readonly signInUrl: string;
  readonly code: string;
  readonly checking: boolean;
  readonly onCode: (code: string) => void;
  readonly onPaste: () => void;
  readonly onFinish: () => void;
  readonly onCancel: () => void;
}

export const CodeCard = ({ signInUrl, code, checking, onCode, onPaste, onFinish, onCancel }: Props) => {
  const id = useId();
  return (
    <form
      aria-labelledby={id}
      className="flex w-100 max-w-full flex-col gap-2.5 border border-rule bg-paper px-6 py-5"
      onSubmit={(event) => {
        event.preventDefault();
        onFinish();
      }}
    >
      <h3 id={id} className="text-heading text-ink">
        {checking ? 'Checking the code' : 'Finish in your browser'}
      </h3>
      <p className="text-control text-ink-2">
        {checking
          ? 'This takes a few seconds.'
          : 'Zotero has opened a page there. Allow access, then bring back the code it shows.'}
      </p>
      <div className="flex items-end gap-1">
        <Field label="Code from Zotero" className="flex-1" value={code} onChange={onCode} />
        {!checking && <IconButton icon={ClipboardPasteIcon} label="Paste the code" onClick={onPaste} />}
      </div>
      <div className="flex flex-wrap justify-end gap-2.5 pt-2.5">
        <ActionButton onClick={onCancel}>Cancel</ActionButton>
        {!checking && (
          <ActionButton asChild>
            <a target="_blank" rel="noreferrer" href={signInUrl}>
              Open the page again
            </a>
          </ActionButton>
        )}
        <ActionButton kind="primary" type="submit" disabled={!code.trim()}>
          {checking ? 'Checking…' : 'Finish'}
        </ActionButton>
      </div>
    </form>
  );
};
