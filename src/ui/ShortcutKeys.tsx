import { FOCUS_RING } from './focusRing';

export interface ShortcutKeysProps {
  /** What the keys do, for the button's name. */
  action: string;
  keys: readonly string[];
  onEdit: () => void;
}

export const ShortcutKeys = ({ action, keys, onEdit }: ShortcutKeysProps) => (
  <button
    type="button"
    aria-label={`Change shortcut for ${action}, now ${keys.join(' ')}`}
    className={`flex cursor-pointer gap-1 ${FOCUS_RING}`}
    onClick={onEdit}
  >
    {keys.map((key) => (
      <kbd
        key={key}
        className="h-6 min-w-6 border border-rule px-1.5 text-center font-sans text-xs leading-6 text-ink"
      >
        {key}
      </kbd>
    ))}
  </button>
);
