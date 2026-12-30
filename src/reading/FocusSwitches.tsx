import { SwitchRow } from '@dopamindlabs/writer-ui/SwitchRow';
import { fieldSetter } from '@/settings/fieldSetter';
import type { FocusPreferences, SectionProps } from '@/settings/settings.types';

export const FocusSwitches = (props: SectionProps<FocusPreferences>) => {
  const { value } = props;
  const set = fieldSetter(props);
  return (
    <div className="text-control">
      <SwitchRow label="Fade all but this paragraph" checked={value.fade} onChange={set('fade')} />
      <SwitchRow label="Mute notifications" checked={value.mute} onChange={set('mute')} />
      <SwitchRow label="Show time left" checked={value.showTime} onChange={set('showTime')} />
    </div>
  );
};
