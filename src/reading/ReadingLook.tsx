import { SwitchRow } from '@dopamindlabs/writer-ui/SwitchRow';
import { useId } from 'react';
import { CloseIcon } from '@dopamindlabs/writer-ui';
import { fieldSetter } from '@/settings/fieldSetter';
import { PAGE_MOVEMENT } from '@/settings/pageMovement';
import { PageColourPicker } from '@/settings/PageColourPicker';
import type { ReadingPreferences, SectionProps } from '@/settings/settings.types';
import { ChipGroup } from '@/ui/ChipGroup';
import { IconButton } from '@/ui/IconButton';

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
        <h2 id={id} className="title-window text-ink">
          Reading look
        </h2>
        <IconButton label="Close" icon={CloseIcon} onClick={props.onClose} />
      </div>
      <div>
        <p className="mb-2 text-caption text-ink-3">Page colour</p>
        <PageColourPicker value={value.pageColour} onChange={set('pageColour')} />
      </div>
      <div>
        <p className="mb-2 text-caption text-ink-3">Move through pages by</p>
        <ChipGroup
          label="Move through pages by"
          choices={PAGE_MOVEMENT}
          value={value.movement}
          onChange={set('movement')}
        />
      </div>
      <div className="text-control">
        <SwitchRow
          label="Trim wide margins"
          checked={value.trimMargins}
          onChange={set('trimMargins')}
        />
        <SwitchRow
          label="Fade all but this paragraph"
          checked={props.fade}
          onChange={props.onFadeChange}
        />
        <SwitchRow
          label="Show highlights"
          checked={value.showHighlights}
          onChange={set('showHighlights')}
        />
      </div>
    </section>
  );
};
