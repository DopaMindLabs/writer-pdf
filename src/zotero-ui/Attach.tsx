import { FileInputTrigger } from '@dopamindlabs/writer-ui/FileInputTrigger';
import { ActionButton } from './ActionButton.js';

export const Attach = ({ set }: { readonly set: (file?: File) => void }) => (
  <FileInputTrigger
    accept=".pdf"
    onPick={(files) => {
      set(files[0]);
    }}
  >
    {(open) => (
      <ActionButton kind="primary" onClick={open}>
        Attach a PDF
      </ActionButton>
    )}
  </FileInputTrigger>
);
