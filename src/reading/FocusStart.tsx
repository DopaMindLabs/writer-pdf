import { useId } from 'react';
import { CloseIcon } from '@dopamindlabs/writer-ui';
import { fieldSetter } from '@/settings/fieldSetter';
import { FOCUS_MINUTES, FOCUS_READ } from '@/settings/focusChoices';
import { FocusToolPicker } from '@/settings/FocusToolPicker';
import type { FocusPreferences, SectionProps } from '@/settings/settings.types';
import { Button } from '@/ui/Button';
import { ChipGroup } from '@/ui/ChipGroup';
import { IconButton } from '@/ui/IconButton';
import { TextField } from '@/ui/TextField';
import { FocusField } from './FocusField';
import { FocusSwitches } from './FocusSwitches';

export interface FocusStartProps extends SectionProps<FocusPreferences> {
  question: string;
  onQuestionChange: (question: string) => void;
  onCancel: () => void;
  onStart: () => void;
}

export const FocusStart = (props: FocusStartProps) => {
  const id = useId();
  const { value } = props;
  const set = fieldSetter(props);
  return (
    <section
      role="dialog"
      aria-labelledby={id}
      className="w-130 max-w-full border border-rule bg-paper shadow-popover"
    >
      <div className="flex items-center justify-between border-b border-rule py-3.5 pr-4 pl-5">
        <h2 id={id} className="title-window text-ink">
          Focus
        </h2>
        <IconButton label="Close" icon={CloseIcon} onClick={props.onCancel} />
      </div>
      <div className="flex flex-col gap-5.5 px-6 py-5.5">
        <TextField
          label="One thing to find out"
          value={props.question}
          onChange={props.onQuestionChange}
        />
        <FocusField title="Read">
          <ChipGroup label="Read" choices={FOCUS_READ} value={value.read} onChange={set('read')} />
        </FocusField>
        <FocusField title="For">
          <ChipGroup
            label="For"
            choices={FOCUS_MINUTES}
            value={value.minutes}
            onChange={set('minutes')}
          />
        </FocusField>
        <FocusField title="Keep on screen">
          <FocusToolPicker value={value.tools} onChange={set('tools')} />
        </FocusField>
        <FocusSwitches value={value} onChange={props.onChange} />
      </div>
      <div className="flex justify-end gap-2.5 border-t border-rule px-5 py-3.5">
        <Button onClick={props.onCancel}>Cancel</Button>
        <Button kind="primary" onClick={props.onStart}>
          Start
        </Button>
      </div>
    </section>
  );
};
