import { SwitchRow as WriterSwitchRow, type SwitchRowProps } from '@dopamindlabs/writer-ui/SwitchRow';

export const SwitchRow = (props: SwitchRowProps) => (
  <div className="border-b border-rule-s text-sm last:border-b-0 [--control:3.25rem]">
    <WriterSwitchRow {...props} />
  </div>
);
