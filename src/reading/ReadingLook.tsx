import { useId } from 'react';
import { X } from 'lucide-react';
import { fieldSetter } from '@/settings/fieldSetter';
import { PAGE_MOVEMENT } from '@/settings/pageMovement';
import { PageColourPicker } from '@/settings/PageColourPicker';
import type { ReadingPreferences, SectionProps } from '@/settings/settings.types';
import { ChipGroup } from '@/ui/ChipGroup';
import { IconButton } from '@/ui/IconButton';
import { SwitchLine } from './SwitchLine';

export interface ReadingLookProps extends SectionProps<ReadingPreferences> {
  fade: boolean;
  onFadeChange: (fade: boolean) => void;
  onClose: () => void;
}

export const ReadingLook = (props: ReadingLookProps) => {
  const id = useId();
  const { value } = props;
  const set = fieldSetter(props);
  return (
    <section
      role="dialog"
      aria-labelledby={id}
      className="flex w-82 flex-col gap-4 border border-rule bg-paper px-5 pt-3 pb-3.5 shadow-popover"
    >
      <div className="-mr-2.5 flex items-center justify-between">
        <h2 id={id} className="font-serif text-[17px] text-ink">
          Reading look
        </h2>
        <IconButton label="Close" icon={X} onClick={props.onClose} />
      </div>
      <PageColourPicker value={value.pageColour} onChange={set('pageColour')} />
      <div>
        <p className="mb-2 text-xs text-ink-3">Move through pages by</p>
        <ChipGroup
          label="Move through pages by"
          choices={PAGE_MOVEMENT}
          value={value.movement}
          onChange={set('movement')}
        />
      </div>
      <div>
        <SwitchLine
          label="Trim wide margins"
          checked={value.trimMargins}
          onChange={set('trimMargins')}
        />
        <SwitchLine
          label="Fade all but this paragraph"
          checked={props.fade}
          onChange={props.onFadeChange}
        />
        <SwitchLine
          label="Show highlights"
          checked={value.showHighlights}
          onChange={set('showHighlights')}
        />
      </div>
    </section>
  );
};
