import { FileInputTrigger } from '@dopamindlabs/writer-ui/FileInputTrigger';
import { Action } from './Action.js';

export const Attach = ({ set }: { readonly set: (file?: File) => void }) => (
  <FileInputTrigger
    accept=".pdf"
    onPick={(files) => {
      set(files[0]);
    }}
  >
    {(open) => (
      <Action kind="primary" onClick={open}>
        Attach a PDF
      </Action>
    )}
  </FileInputTrigger>
);
