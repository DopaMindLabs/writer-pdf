import { ButtonBase } from '@dopamindlabs/writer-ui/ButtonBase';
import { cn } from '@dopamindlabs/writer-ui/cn';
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
        <ButtonBase
          key={theme.value}
          aria-pressed={chosen}
          className={`cursor-pointer self-start text-left ${FOCUS_RING}`}
          onClick={() => {
            onChange(theme.value);
          }}
        >
          <span
            className={cn(
              'block',
              chosen ? 'outline-2 outline-offset-2 outline-ink' : 'outline outline-rule',
            )}
          >
            <ThemePicture theme={theme.value} />
          </span>
          <span
            className={cn(
              'mt-2 block text-caption',
              chosen ? 'font-medium text-ink' : 'text-ink-3',
            )}
          >
            {theme.name}
          </span>
        </ButtonBase>
      );
    })}
  </div>
);
