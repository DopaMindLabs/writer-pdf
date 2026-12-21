import { useRef } from 'react';
import { Plus } from 'lucide-react';
interface PickerProps {
  busy: boolean;
  add: (file?: File) => void;
}
export const LibraryPicker = ({ busy, add }: PickerProps) => {
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className="title">
      <h1>Library</h1>
      <input
        hidden
        ref={input}
        type="file"
        accept=".pdf,application/pdf"
        aria-label="Choose PDF"
        onChange={(e) => {
          add(e.target.files?.[0]);
          e.target.value = '';
        }}
      />
      <button className="accent" disabled={busy} onClick={() => input.current?.click()}>
        <Plus />
        Open PDF
      </button>
    </div>
  );
};
