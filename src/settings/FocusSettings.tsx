import { ChipRow } from './ChipRow';
import { FOCUS_MINUTES, FOCUS_READ } from './focusChoices';
import { FocusToolPicker } from './FocusToolPicker';
import { fieldSetter } from './fieldSetter';
import { SettingGroup } from './SettingGroup';
import type { FocusPreferences, SectionProps } from './settings.types';
import { SwitchRow } from './SwitchRow';

export const FocusSettings = ({ value, onChange }: SectionProps<FocusPreferences>) => {
  const set = fieldSetter({ value, onChange });
  return (
    <>
      <SettingGroup title="Starting">
        <ChipRow label="Read" choices={FOCUS_READ} value={value.read} onChange={set('read')} />
        <ChipRow
          label="For"
          choices={FOCUS_MINUTES}
          value={value.minutes}
          onChange={set('minutes')}
        />
        <SwitchRow
          label="Ask for one thing to find out"
          checked={value.askQuestion}
          onChange={set('askQuestion')}
        />
      </SettingGroup>
      <SettingGroup title="While reading">
        <SwitchRow
          label="Fade all but this paragraph"
          checked={value.fade}
          onChange={set('fade')}
        />
        <SwitchRow label="Mute notifications" checked={value.mute} onChange={set('mute')} />
        <SwitchRow label="Show time left" checked={value.showTime} onChange={set('showTime')} />
      </SettingGroup>
      <SettingGroup title="Keep on screen">
        <div className="pt-1">
          <FocusToolPicker value={value.tools} onChange={set('tools')} />
        </div>
      </SettingGroup>
      <SettingGroup title="At the end">
        <SwitchRow
          label="Ask what I found out"
          checked={value.askFound}
          onChange={set('askFound')}
        />
        <SwitchRow
          label="Remind me to take a break"
          checked={value.remindBreak}
          onChange={set('remindBreak')}
        />
        <SwitchRow label="Play a sound" checked={value.sound} onChange={set('sound')} />
      </SettingGroup>
    </>
  );
};
