import type { SectionProps } from './settings.types';

/** `fieldSetter(props)('zoom')` returns a change handler for that one setting. */
export const fieldSetter =
  <Preferences extends object>({ value, onChange }: SectionProps<Preferences>) =>
  <Key extends keyof Preferences>(key: Key) =>
  (next: Preferences[Key]) => {
    onChange({ ...value, [key]: next });
  };
