import { useRef } from 'react';
import { Button } from '@/ui/Button';
import { EmptyLibraryCovers } from '@/shelf/EmptyLibraryCovers';
import { EmptyState } from '@/ui/EmptyState';

export const usePicker = (add: (files: File[]) => void) => {
  const file = useRef<HTMLInputElement>(null);
  const folder = useRef<HTMLInputElement>(null);
  const choose = () => {
    file.current?.click();
  };
  const directory = () => {
    if (folder.current) {
      folder.current.webkitdirectory = true;
      folder.current.click();
    }
  };
  const inputs = (
    <>
      <input
        type="file"
        aria-label="Add PDFs"
        multiple
        hidden
        ref={file}
        accept=".pdf,application/pdf"
        onChange={(e) => {
          add(Array.from(e.target.files ?? []));
          e.target.value = '';
        }}
      />
      <input
        type="file"
        aria-label="Add folder"
        multiple
        hidden
        ref={folder}
        onChange={(e) => {
          add(Array.from(e.target.files ?? []).filter((f) => /\.pdf$/i.test(f.name)));
          e.target.value = '';
        }}
      />
    </>
  );
  const actions = (
    <>
      <Button kind="primary" onClick={choose}>
        Choose a PDF
      </Button>
      <Button onClick={directory}>Choose a folder</Button>
    </>
  );
  const picture = <EmptyLibraryCovers />;
  const empty = <EmptyState title="What are you reading first?" {...{ actions, picture }} drop="ready" />;
  return { choose, directory, inputs, empty };
};
