import { useId } from 'react';
import { IconButton } from '@dopamindlabs/writer-ui/icon';
import { Action } from './Action.js';
import { Field } from './Field.js';

interface Props {
  /** The page on zotero.org that shows the code. */
  readonly page: string;
  readonly code: string;
  readonly checking: boolean;
  readonly onCode: (code: string) => void;
  readonly onPaste: () => void;
  readonly onFinish: () => void;
  readonly onCancel: () => void;
}

/** The step between zotero.org and this app: bring back the code. */
export const CodeCard = ({ page, code, checking, onCode, onPaste, onFinish, onCancel }: Props) => {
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
        {!checking && <IconButton icon="paste" label="Paste the code" onClick={onPaste} />}
      </div>
      <div className="flex flex-wrap justify-end gap-2.5 pt-2.5">
        <Action onClick={onCancel}>Cancel</Action>
        {!checking && (
          <Action asChild>
            <a target="_blank" rel="noreferrer" href={page}>
              Open the page again
            </a>
          </Action>
        )}
        <Action kind="primary" type="submit" disabled={!code.trim()}>
          {checking ? 'Checking…' : 'Finish'}
        </Action>
      </div>
    </form>
  );
};
