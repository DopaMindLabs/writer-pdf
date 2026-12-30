import { ButtonBase } from '@dopamindlabs/writer-ui/ButtonBase';
import { cn } from '@dopamindlabs/writer-ui/cn';
import { FOCUS_RING } from '@/ui/focusRing';
import type { PageColour } from './settings.types';

export interface PageColourPickerProps {
  value: PageColour;
  onChange: (value: PageColour) => void;
}

const PAGES: readonly { value: PageColour; name: string; look: string }[] = [
  { value: 'white', name: 'White', look: 'bg-page-white text-page-ink' },
  { value: 'cream', name: 'Cream', look: 'bg-page-cream text-page-ink' },
  { value: 'grey', name: 'Grey', look: 'bg-page-grey text-page-ink' },
  { value: 'dark', name: 'Dark', look: 'bg-page-dark text-page-ink-inverse' },
];

export const PageColourPicker = ({ value, onChange }: PageColourPickerProps) => (
  <div role="group" aria-label="Page colour" className="flex gap-3">
    {PAGES.map((page) => {
      const chosen = page.value === value;
      return (
        <ButtonBase
          key={page.value}
          aria-pressed={chosen}
          className={`min-w-14 flex-1 cursor-pointer text-left ${FOCUS_RING}`}
          onClick={() => {
            onChange(page.value);
          }}
        >
          <span
            aria-hidden="true"
            className={cn(
              'title-dialog block h-14 text-center leading-14',
              page.look,
              chosen ? 'outline-2 outline-offset-2 outline-ink' : 'outline outline-rule',
            )}
          >
            Aa
          </span>
          <span
            className={cn(
              'mt-2 block text-caption',
              chosen ? 'font-medium text-ink' : 'text-ink-3',
            )}
          >
            {page.name}
          </span>
        </ButtonBase>
      );
    })}
  </div>
);
