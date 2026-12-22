export type ControlSize = 'compact' | 'touch';

export interface Choice<Value extends string> {
  value: Value;
  label: string;
}
