import { clsx } from 'clsx';
import { Search, X } from 'lucide-react';
import { IconButton } from './IconButton';
import type { ControlSize } from './ui.types';

export interface SearchFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  size?: ControlSize;
}

export const SearchField = ({ label, value, onChange, size = 'compact' }: SearchFieldProps) => (
  <div
    className={clsx(
      'flex items-center gap-2 border bg-paper pl-2.5 focus-within:border-ink',
      size === 'touch' ? 'h-11' : 'h-8',
      value ? 'border-ink' : 'border-rule',
    )}
  >
    <Search aria-hidden="true" size={14} strokeWidth={1.5} className="shrink-0 text-ink-3" />
    <input
      type="text"
      role="searchbox"
      aria-label={label}
      placeholder="Search"
      value={value}
      className="min-w-0 flex-1 bg-transparent text-[13px] text-ink outline-none placeholder:text-ink-3"
      onChange={(event) => {
        onChange(event.target.value);
      }}
    />
    {value ? (
      <IconButton
        label="Clear search"
        icon={X}
        onClick={() => {
          onChange('');
        }}
      />
    ) : null}
  </div>
);
