import { clsx } from 'clsx';
import { FOCUS_RING } from '@/ui/focusRing';
import type { ThemeName } from './settings.types';
import { ThemePicture } from './ThemePicture';

export interface ThemePickerProps {
  value: ThemeName;
  onChange: (value: ThemeName) => void;
}

const THEMES: readonly { value: ThemeName; name: string }[] = [
  { value: 'light', name: 'Light' },
  { value: 'dark', name: 'Dark' },
  { value: 'hc-light', name: 'High contrast light' },
  { value: 'hc-dark', name: 'High contrast dark' },
];

export const ThemePicker = ({ value, onChange }: ThemePickerProps) => (
  <div role="group" aria-label="Theme" className="grid grid-cols-2 gap-4 sm:grid-cols-4">
    {THEMES.map((theme) => {
      const chosen = theme.value === value;
      return (
        <button
          key={theme.value}
          type="button"
          aria-pressed={chosen}
          className={`cursor-pointer self-start text-left ${FOCUS_RING}`}
          onClick={() => {
            onChange(theme.value);
          }}
        >
          <span
            className={clsx(
              'block',
              chosen ? 'outline-2 outline-offset-2 outline-ink' : 'outline outline-rule',
            )}
          >
            <ThemePicture theme={theme.value} />
          </span>
          <span
            className={clsx('mt-2 block text-xs', chosen ? 'font-medium text-ink' : 'text-ink-3')}
          >
            {theme.name}
          </span>
        </button>
      );
    })}
  </div>
);
