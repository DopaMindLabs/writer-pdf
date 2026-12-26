import { SearchField as WriterSearchField } from '@dopamindlabs/writer-ui/SearchField';
import { cn } from '@dopamindlabs/writer-ui/cn';
import type { ControlSize } from './ui.types';

export interface SearchFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  size?: ControlSize;
}

export const SearchField = ({ label, value, onChange, size = 'compact' }: SearchFieldProps) => (
  <WriterSearchField
    aria-label={label}
    placeholder="Search"
    clearLabel="Clear search"
    value={value}
    className={cn(
      'border bg-paper pl-2.5 [&_input]:min-w-0 [&_input]:text-control [&_input]:placeholder:text-ink-3 [&_svg]:stroke-[1.5]',
      size === 'touch' ? 'h-11 [&_button]:size-11' : 'h-8 [&_button]:size-7',
      value && 'border-ink',
    )}
    onChange={(event) => {
      onChange(event.target.value);
    }}
    onClear={() => {
      onChange('');
    }}
  />
);
