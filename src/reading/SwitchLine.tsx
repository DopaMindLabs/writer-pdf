import { Switch, type SwitchProps } from '@/ui/Switch';

/** A switch in a small window. Settings use SwitchRow, which has more room. */
export const SwitchLine = (props: SwitchProps) => (
  <div className="flex min-h-8 items-center justify-between gap-3">
    <span className="text-[13px] text-ink-2">{props.label}</span>
    <Switch {...props} />
  </div>
);
