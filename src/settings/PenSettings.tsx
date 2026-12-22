import type { Choice } from '@/ui/ui.types';
import { ChipRow } from './ChipRow';
import { SelectRow } from './SelectRow';
import { fieldSetter } from './fieldSetter';
import { SettingGroup } from './SettingGroup';
import type { PenAction, PenPreferences, SectionProps } from './settings.types';
import { SwitchRow } from './SwitchRow';

const ACTIONS: readonly Choice<PenAction>[] = [
  { value: 'highlight', label: 'Highlight' },
  { value: 'eraser', label: 'Eraser' },
  { value: 'undo', label: 'Undo' },
  { value: 'redo', label: 'Redo' },
  { value: 'choose', label: 'Choose text' },
  { value: 'turn', label: 'Turn page' },
  { value: 'nothing', label: 'Nothing' },
];
const HANDS: readonly Choice<PenPreferences['hand']>[] = [
  { value: 'left', label: 'Left hand' },
  { value: 'right', label: 'Right hand' },
];

export const PenSettings = ({ value, onChange }: SectionProps<PenPreferences>) => {
  const set = fieldSetter({ value, onChange });
  return (
    <>
      <SettingGroup title="Pen">
        <SwitchRow
          label="Draw with the pen only"
          checked={value.penOnly}
          onChange={set('penOnly')}
        />
        <SelectRow
          label="Pen button"
          choices={ACTIONS}
          value={value.penButton}
          onChange={set('penButton')}
        />
        <SelectRow
          label="Pen double tap"
          choices={ACTIONS}
          value={value.penDoubleTap}
          onChange={set('penDoubleTap')}
        />
      </SettingGroup>
      <SettingGroup title="Touch">
        <SelectRow
          label="Touch and hold"
          choices={ACTIONS}
          value={value.touchHold}
          onChange={set('touchHold')}
        />
        <SelectRow
          label="Two-finger tap"
          choices={ACTIONS}
          value={value.twoFingerTap}
          onChange={set('twoFingerTap')}
        />
        <SelectRow
          label="Three-finger tap"
          choices={ACTIONS}
          value={value.threeFingerTap}
          onChange={set('threeFingerTap')}
        />
        <SelectRow
          label="Tap the page edge"
          choices={ACTIONS}
          value={value.edgeTap}
          onChange={set('edgeTap')}
        />
      </SettingGroup>
      <SettingGroup title="Hand">
        <ChipRow
          label="I hold the pen in my"
          choices={HANDS}
          value={value.hand}
          onChange={set('hand')}
        />
      </SettingGroup>
    </>
  );
};
