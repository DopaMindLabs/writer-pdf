import { fieldSetter } from '@/settings/fieldSetter';
import type { FocusPreferences, SectionProps } from '@/settings/settings.types';
import { SwitchLine } from './SwitchLine';

export const FocusSwitches = (props: SectionProps<FocusPreferences>) => {
  const { value } = props;
  const set = fieldSetter(props);
  return (
    <div>
      <SwitchLine label="Fade all but this paragraph" checked={value.fade} onChange={set('fade')} />
      <SwitchLine label="Mute notifications" checked={value.mute} onChange={set('mute')} />
      <SwitchLine label="Show time left" checked={value.showTime} onChange={set('showTime')} />
    </div>
  );
};
